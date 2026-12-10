# -*- coding: utf-8 -*-
# SPDX-License-Identifier: Apache-2.0
# Copyright (C) 2026 Patanegra Soft <https://patanegra.com>
"""A pns cron repeats on every series: one file, in every stack."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODULE = next(
    p.name for p in sorted((ROOT / 'stacks' / 'owl2').iterdir())
    if p.is_dir() and (p / '__manifest__.py').is_file()
)
STACKS = ('owl1', 'owl2', 'owl3')


def _cron(stack):
    return ROOT / 'stacks' / stack / MODULE / 'models' / 'ir_cron.py'


def test_every_stack_has_the_same_file():
    texts = {_cron(s).read_bytes() for s in STACKS}
    assert len(texts) == 1


def test_every_stack_loads_it():
    for stack in STACKS:
        init = (ROOT / 'stacks' / stack / MODULE / 'models' / '__init__.py').read_text(encoding='utf-8')
        assert 'from . import ir_cron' in init, stack


def test_it_acts_only_where_odoo_counts_runs():
    text = _cron('owl2').read_text(encoding='utf-8')
    assert "'numbercall' not in self._fields" in text
    assert "'numbercall' in self._fields" in text
    assert "'numbercall' in values" in text
