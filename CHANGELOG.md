# Changelog

What changes for people who use this module, one section per published version, newest first. The heading is the git tag.

## owl1-1.2.79_owl2-1.2.98_owl3-1.2.98 (2027-01-02)

- Nothing changes on screen. The test that opens Odoo in a browser also runs on Odoo 14 to 17 databases whose administrator password is not "admin", and on Odoo 16 with a current Chrome.

## owl1-1.2.78_owl2-1.2.97_owl3-1.2.97 (2026-12-27)

- Odoo 19 and later: progress jobs of other PNS modules run inline inside tests again. Odoo 19 no longer marks the test thread, so a job committed the test cursor and the test failed.

## owl1-1.2.77_owl2-1.2.96_owl3-1.2.96 (2026-12-26)

- Odoo 16 and later: the same, in the gear. A module says where Tools shows and what it opens (`addTools`); pns_base draws the entry. It can also hide it from people outside some groups.
- Odoo 16 and later: one copy button for fields (`PnsCopyField`). A module gives its own look and, if it wants, its own words for "Copied".
- Odoo 14 and 15: one Tools button for every PNS module. A module says which list, form or kanban wants it and what it opens; pns_base draws it and puts it in its place (on a form, beside Edit and Create). Odoo 16 and later use the gear, as before.
- Odoo 16: forms get the same gear button as lists, with the tools other modules register for forms. On Odoo 17 and later Odoo's own gear shows them, as before.

## owl1-1.2.76_owl2-1.2.94_owl3-1.2.94 (2026-12-10)

- Odoo 14 to 16: scheduled actions of PNS modules keep repeating, as on Odoo 17 and later. Before, one written without a run count ran once and switched itself off. Updating the module turns those back on.

## owl1-1.2.74_owl2-1.2.92_owl3-1.2.92 (2026-11-19)

- Odoo 17.0: screens of other PNS modules reach the server again; the chat could not open a session.
- Odoo 16: field widgets of other PNS modules load again ("C is not a constructor"), and the operation result dialog shows only the alerts that apply.
- Spanish: the import review and operation result dialogs are translated in every version, Odoo 14 to 16 included. Odoo 16 now loads the Spanish catalogue.

## owl1-1.2.70_owl2-1.2.84_owl3-1.2.84 (2026-11-12)

- Odoo 16: the progress dialog and the record link in lists load again; their screen templates were missing there.
- Apps page and README: each Odoo version links to its page on www.patanegra.com, and the store cover is easier to read in the grid.

## owl1-1.2.69_owl2-1.2.83_owl3-1.2.83 (2026-11-09)

- Banners (Apps store, README and site) show the seven supported series, 14.0 to 20.0; the old ones still said 14 and 19. Images only.

## owl1-1.2.68_owl2-1.2.82_owl3-1.2.82 (2026-11-09)

- Seven tested series, each with its flat branch: 14.0 and 15.0 (owl1), 16.0 to 19.0 (owl2) and 20.0 (owl3, a new stack written for Owl 3).
- Odoo 20: modules keep their `ir.model.access.csv` and `ir.rule` records, turned into the `ir.access` rows that give the same access; a rule Odoo 20 cannot say that way is named in the server log. `get_param` / `set_param` answer as before; Font Awesome icons draw again.
- Odoo 16: lists get a gear button with the tools other modules register. On Odoo 17 and later the import review and result screens open again.
- Security: the "include secrets?" export question only runs the export that opened it; a user can no longer point it at another model or method. New helpers in `utils/compat.py`: `binary_bytes`, `content_disposition`; exported files are saved through `raw`.

## owl1-1.2.56_owl2-1.2.65 (2026-11-04)

- Store page: a new 2:1 thumbnail, so the Odoo Apps listing no longer crops the sides of the banner.

## owl1-1.2.55_owl2-1.2.64 (2026-11-04)

- Store page: a new banner that says what the module is and which Odoo series are tested (14.0 and 19.0). The image is much smaller.

## owl1-1.2.54_owl2-1.2.63 (2026-11-02)

- First Odoo test: it opens the web client and fails on any JavaScript error. It needs Chrome; without it Odoo skips the test.
- Store page and README explain this test.

## owl1-1.2.53_owl2-1.2.62 (2026-11-02)

- First public release. The shared base for every PNS module: install it first. The other modules depend on it; it depends on none of them.
- Views written the old way (`attrs`, `<tree>`) keep working on Odoo 17 and later. It also ships a small library: one name for helpers Odoo renamed between versions, toasts and reports, portable import/export, PDF and picture helpers, a full-screen picture viewer and an operation-result wizard.
- Security: the export wizard only deletes the exported file of the user who made it, not any attachment.
- Translations: "Warnings" and "Errors" in operation reports are translated, and on Odoo 19 the Python and JavaScript texts of the module load their translation.
