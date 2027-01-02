# -*- coding: utf-8 -*-
# SPDX-License-Identifier: Apache-2.0
# Copyright (C) 2026 Patanegra Soft <https://patanegra.com>
"""The web client starts with this module's assets and no JavaScript error.

Installing a module never runs its JavaScript: Odoo builds the bundles the
first time a browser asks for them. An import or a patch() that this series
does not accept only shows here. Without Chrome or websocket-client, Odoo
skips the test.
"""

from unittest.mock import patch

from odoo.tests import HttpCase, common, tagged

_STARTED = """
(function wait(left) {
    if (document.querySelector('.o_action_manager')) {
        console.log('test successful');
    } else if (left <= 0) {
        console.error('the web client did not start');
    } else {
        setTimeout(function () { wait(left - 1); }, 250);
    }
})(120);
"""


def _with_valid_origin(request):
    """Odoo 16 empties the storage of "127.0.0.1" once the test is over.

    Current Chrome wants a URL there and refuses; the test failed after passing.
    """
    def _request(browser, method, *args, **kwargs):
        origin = (kwargs.get('params') or {}).get('origin')
        if method == 'Storage.clearDataForOrigin' and origin and '://' not in origin:
            kwargs['params'] = dict(kwargs['params'], origin='http://' + origin)
        return request(browser, method, *args, **kwargs)
    return _request


@tagged('post_install', '-at_install', 'pns_base')
class TestWebClientStarts(HttpCase):

    def setUp(self):
        """Odoo 14 to 17 log in with the login as the password.

        A database in use has its own. Only the hash changes, and the test
        rolls it back: no password policy, no mail to the user.
        """
        super().setUp()
        admin = self.env['res.users'].search([('login', '=', 'admin')], limit=1)
        admin._set_encrypted_password(
            admin.id, admin._crypt_context().hash('admin'))
        request = getattr(common.ChromeBrowser, '_websocket_request', None)
        if request:  # Odoo 16 and later
            patcher = patch.object(
                common.ChromeBrowser, '_websocket_request',
                _with_valid_origin(request))
            patcher.start()
            self.addCleanup(patcher.stop)

    def test_backend_starts_without_errors(self):
        self.browser_js('/web', _STARTED, login='admin', timeout=60)
