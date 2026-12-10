# -*- coding: utf-8 -*-
# SPDX-License-Identifier: Apache-2.0
# Copyright (C) 2026 Patanegra Soft <https://patanegra.com>
"""A pns cron repeats on every series.

Odoo 14 to 16 run a cron ``numbercall`` times, 1 by default, and then switch
it off. Odoo 17 and later have no such field: a cron repeats. A cron that a
module depending on pns_base writes in its XML without ``numbercall`` repeats
forever on 14 to 16 too, so one XML serves 16 to 19. Odoo's own crons and
other vendors' keep what they wrote.
"""

from odoo import api, models

BASE = 'pns_base'


def modules_on_base(cr):
    """pns_base and every module that depends on it, directly or not."""
    cr.execute(
        """
        WITH RECURSIVE on_base(name) AS (
            SELECT %s::varchar
            UNION
            SELECT m.name::varchar
              FROM ir_module_module m
              JOIN ir_module_module_dependency d ON d.module_id = m.id
              JOIN on_base b ON b.name = d.name
        )
        SELECT name FROM on_base
        """,
        (BASE,),
    )
    return {row[0] for row in cr.fetchall()}


class IrCron(models.Model):
    _inherit = 'ir.cron'

    def init(self):
        super().init()
        self._revive_base_crons()

    @api.model
    def _revive_base_crons(self):
        """Crons already created with 1 run, or switched off after it, repeat again."""
        if 'numbercall' not in self._fields:
            return 0
        self.env.cr.execute(
            """
            UPDATE ir_cron
               SET numbercall = -1,
                   active = (active OR numbercall = 0)
             WHERE numbercall >= 0
               AND id IN (
                   SELECT res_id FROM ir_model_data
                    WHERE model = 'ir.cron'
                      AND module IN %s
               )
            """,
            (tuple(modules_on_base(self.env.cr)),),
        )
        return self.env.cr.rowcount

    @api.model
    def _load_records(self, data_list, update=False):
        if 'numbercall' in self._fields:
            modules = None
            for data in data_list:
                values = data.get('values') or {}
                module = (data.get('xml_id') or '').partition('.')[0]
                if not module or 'numbercall' in values:
                    continue
                if modules is None:
                    modules = modules_on_base(self.env.cr)
                if module in modules:
                    data['values'] = dict(values, numbercall=-1)
        return super()._load_records(data_list, update=update)
