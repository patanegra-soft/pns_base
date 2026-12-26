/* SPDX-License-Identifier: Apache-2.0
 * Copyright (C) 2026 Patanegra Soft <https://patanegra.com>
 *
 * Tools button of the PNS modules on Odoo 14 and 15, in one place.
 *
 * A module says what it wants; this draws it and puts it where it goes:
 * next to Create on a list or a kanban, inside the Edit / Create block on
 * a form (beside that block it would fall to a line of its own). Odoo 16
 * and later: registry "cogMenu" (the gear), same idea.
 *
 *   var tools = require('pns_base.tools');
 *   tools.add('my_module.my_tools', {
 *       model: 'my.model',              // or isDisplayed(controller, viewType)
 *       views: ['list'],                // list, form, kanban; default list
 *       action: 'my_module.action_x',   // or onClick(controller, context)
 *       title: myTitle,                 // tooltip: a function that translates when drawn
 *       label: myLabel,                 // optional, same; may return a promise; default Tools
 *       groups: 'my_module.group_x',    // optional: only for this group (or a list: any of them)
 *       reload: true,                   // optional: reload the view on close
 *   });
 *
 * On a form the action gets active_model and active_id; elsewhere, nothing.
 */
odoo.define('pns_base.tools', function (require) {
    "use strict";

    var core = require('web.core');
    var session = require('web.session');
    var FormController = require('web.FormController');
    var KanbanController = require('web.KanbanController');
    var ListController = require('web.ListController');

    var _t = core._t;
    var entries = [];

    function add(key, entry) {
        entries = entries.filter(function (other) { return other.key !== key; });
        entries.push(Object.assign({key: key, views: ['list']}, entry));
    }

    function wanted(entry, controller, viewType) {
        if (entry.views.indexOf(viewType) < 0) {
            return false;
        }
        if (entry.isDisplayed) {
            return Boolean(entry.isDisplayed(controller, viewType));
        }
        return entry.model === controller.modelName;
    }

    function allowed(entry) {
        if (!entry.groups) {
            return Promise.resolve(true);
        }
        var groups = [].concat(entry.groups);
        return Promise.all(groups.map(function (group) {
            return session.user_has_group(group);
        })).then(function (has) {
            return has.some(Boolean);
        });
    }

    function labelOf(entry, controller) {
        if (typeof entry.label === 'function') {
            return Promise.resolve(entry.label(controller)).then(
                function (text) { return text || _t("Tools"); },
                function () { return _t("Tools"); }
            );
        }
        return Promise.resolve(entry.label ? String(entry.label) : _t("Tools"));
    }

    function titleOf(entry, label) {
        var title = typeof entry.title === 'function' ? entry.title() : entry.title;
        return title ? String(title) : label;
    }

    function slotOf(controller, viewType) {
        if (viewType === 'form') {
            var $view = controller.$buttons.find('.o_form_buttons_view');
            if ($view.length) {
                return $view;
            }
        }
        return controller.$buttons;
    }

    function open(entry, controller, recordId) {
        var context = {};
        var id = recordId();
        if (id) {
            context.active_model = controller.modelName;
            context.active_id = id;
        }
        if (entry.onClick) {
            return entry.onClick(controller, context);
        }
        var options = {additional_context: context};
        if (entry.reload) {
            options.on_close = function () { return controller.reload(); };
        }
        return controller.do_action(entry.action, options);
    }

    function paint(controller, viewType, recordId) {
        if (!controller.$buttons || !controller.$buttons.length) {
            return;
        }
        entries.forEach(function (entry) {
            if (!wanted(entry, controller, viewType)) {
                return;
            }
            var css = 'o_pns_tools_' + entry.key.replace(/[^\w-]/g, '_');
            Promise.all([allowed(entry), labelOf(entry, controller)]).then(function (res) {
                if (!res[0] || !controller.$buttons || controller.$buttons.find('.' + css).length) {
                    return;
                }
                var $button = $('<button>', {
                    type: 'button',
                    class: 'btn btn-secondary o_pns_tools ' + css,
                    title: titleOf(entry, res[1]),
                    style: 'margin-left: 4px;',
                    click: function () {
                        open(entry, controller, recordId);
                    },
                });
                $button.append($('<i>', {class: 'fa fa-cog'}), ' ', document.createTextNode(res[1]));
                slotOf(controller, viewType).append($button);
            });
        });
    }

    ListController.include({
        renderButtons: function () {
            this._super.apply(this, arguments);
            paint(this, 'list', function () { return false; });
        },
    });

    KanbanController.include({
        renderButtons: function () {
            this._super.apply(this, arguments);
            paint(this, 'kanban', function () { return false; });
        },
    });

    FormController.include({
        renderButtons: function () {
            this._super.apply(this, arguments);
            var self = this;
            paint(this, 'form', function () {
                var record = self.model.get(self.handle);
                return record && record.res_id;
            });
        },
    });

    return {add: add};
});
