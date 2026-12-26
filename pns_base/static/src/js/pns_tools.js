/** @odoo-module **/
/* SPDX-License-Identifier: Apache-2.0
 * Copyright (C) 2026 Patanegra Soft <https://patanegra.com>
 *
 * One Tools entry for every module (Odoo 16+). A module says where it shows
 * and what it opens; the gear item is drawn here, once:
 *
 *   addTools("pns_foo.thing", { model: "foo.thing", action: "pns_foo.action_tools" });
 *
 * Fields of the entry:
 *   model      model name or list of names (or isDisplayed instead)
 *   views      view types where it shows; default ["list"]
 *   isDisplayed(env)  replaces the model and views test
 *   action     xmlid of the action to open (or onClick instead)
 *   onClick(env, context)  what to do instead of opening an action
 *   label      text or function(env) that may return a promise; default "Tools"
 *   groups     group xmlid or list; the entry shows to members of any of them
 *   reload     reload the view when the action closes
 *   groupNumber  order inside the gear; default 20
 *
 * On a form the action gets active_model and active_id of the record; on a
 * list it gets nothing, so a wizard sees the same context as before.
 * Odoo 14 and 15: pns_tools_v14.js, same fields.
 */
import { Component, onWillStart, useState, xml } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { DropdownItem } from "@web/core/dropdown/dropdown_item";
import { _t } from "@web/core/l10n/translation";
import { user } from "@web/core/user";

const cogMenu = registry.category("cogMenu");
// Group answers, asked once per page load; false until the server answers.
const members = new Map();

function asList(value) {
    if (!value) {
        return [];
    }
    return Array.isArray(value) ? value : [value];
}

function askGroups(groups) {
    for (const group of groups) {
        if (!members.has(group)) {
            members.set(group, false);
            Promise.resolve(user.hasGroup(group)).then(
                (yes) => members.set(group, Boolean(yes)),
                () => members.set(group, false),
            );
        }
    }
}

function recordContext(env) {
    if (env.config.viewType !== "form") {
        return {};
    }
    const resId = env.model?.root?.resId
        || env.services.action.currentController?.props?.resId;
    return resId ? { active_model: env.searchModel.resModel, active_id: resId } : {};
}

class PnsToolsItem extends Component {
    static template = xml`<DropdownItem onSelected.bind="open"><i class="fa fa-cog me-2"></i> <t t-esc="state.label"/></DropdownItem>`;
    static components = { DropdownItem };
    static props = {};
    static entry = {};

    setup() {
        const entry = this.constructor.entry;
        this.state = useState({ label: "" });
        onWillStart(async () => {
            const label = typeof entry.label === "function" ? await entry.label(this.env) : entry.label;
            this.state.label = label || _t("Tools");
        });
    }

    open() {
        const entry = this.constructor.entry;
        const context = recordContext(this.env);
        if (entry.onClick) {
            return entry.onClick(this.env, context);
        }
        const options = { additionalContext: context };
        if (entry.reload) {
            options.onClose = () => this.env.searchModel.search();
        }
        return this.env.services.action.doAction(entry.action, options);
    }
}

export function addTools(key, entry) {
    const models = asList(entry.model);
    const views = asList(entry.views).length ? asList(entry.views) : ["list"];
    const groups = asList(entry.groups);
    askGroups(groups);
    const Item = class extends PnsToolsItem {
        static entry = entry;
    };
    cogMenu.add(key, {
        Component: Item,
        groupNumber: entry.groupNumber || 20,
        isDisplayed: (env) => {
            if (groups.length && !groups.some((group) => members.get(group))) {
                return false;
            }
            if (entry.isDisplayed) {
                return Boolean(entry.isDisplayed(env));
            }
            return models.includes(env.searchModel?.resModel) && views.includes(env.config?.viewType);
        },
    });
}
