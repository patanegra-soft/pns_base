# -*- coding: utf-8 -*-
# SPDX-License-Identifier: Apache-2.0
# Copyright (C) 2026 Patanegra Soft <https://patanegra.com>
"""A cron written without numbercall repeats when its module depends on pns_base."""

from odoo.tests.common import TransactionCase, tagged


@tagged('post_install', '-at_install')
class TestCronRepeat(TransactionCase):

    def _load(self, xml_id):
        return self.env['ir.cron']._load_records([{
            'xml_id': xml_id,
            'values': {
                'name': 'Example cron',
                'model_id': self.env.ref('base.model_res_partner').id,
                'state': 'code',
                'code': 'model.browse()',
                'interval_number': 1,
                'interval_type': 'days',
            },
            'noupdate': True,
        }])

    def test_a_pns_cron_repeats(self):
        cron = self._load('pns_base.test_cron_repeat_example')
        if 'numbercall' in cron._fields:
            self.assertEqual(cron.numbercall, -1)

    def test_another_vendors_cron_keeps_odoo_default(self):
        cron = self._load('base.test_cron_repeat_example')
        if 'numbercall' in cron._fields:
            default = self.env['ir.cron'].default_get(['numbercall'])['numbercall']
            self.assertEqual(cron.numbercall, default)

    def test_a_spent_pns_cron_comes_back(self):
        cron = self._load('pns_base.test_cron_repeat_example')
        if 'numbercall' not in cron._fields:
            return
        cron.write({'numbercall': 0, 'active': False})
        self.env['ir.cron']._revive_base_crons()
        self.env.cr.execute('SELECT numbercall, active FROM ir_cron WHERE id = %s', (cron.id,))
        self.assertEqual(self.env.cr.fetchone(), (-1, True))
