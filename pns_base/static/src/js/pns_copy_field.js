/** @odoo-module **/
/* SPDX-License-Identifier: Apache-2.0
 * Copyright (C) 2026 Patanegra Soft <https://patanegra.com>
 *
 * A field with a copy button (Odoo 16+). A module extends it with its own
 * template (where it calls copyToClipboard) and, if it wants, its own words
 * by overriding the copiedMessage and failedMessage getters.
 */
import { Component } from "@odoo/owl";
import { standardFieldProps } from "@web/views/fields/standard_field_props";
import { useService } from "@web/core/utils/hooks";
import { _t } from "@web/core/l10n/translation";

export class PnsCopyField extends Component {
    static props = {
        ...standardFieldProps,
    };

    setup() {
        this.notification = useService("notification");
    }

    get value() {
        return (this.props.record.data[this.props.name] || "").trim();
    }

    get copiedMessage() {
        return _t("Copied");
    }

    get failedMessage() {
        return _t("Could not copy");
    }

    async copyToClipboard() {
        if (!this.value) {
            return;
        }
        try {
            await navigator.clipboard.writeText(this.value);
            this.notification.add(this.copiedMessage, { type: "success" });
        } catch {
            this.notification.add(this.failedMessage, { type: "danger" });
        }
    }
}
