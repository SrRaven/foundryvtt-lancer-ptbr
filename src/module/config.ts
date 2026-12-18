// Namespace configuration Values

import { ACTOR_TYPES, type LancerActorType } from "./actor/lancer-actor";
import { EntryType, NpcFeatureType } from "./enums";
import type { LancerItemType } from "./item/lancer-item";

const ASCII = `
╭╮╱╱╭━━━┳━╮╱╭┳━━━┳━━━┳━━━╮
┃┃╱╱┃╭━╮┃┃╰╮┃┃╭━╮┃╭━━┫╭━╮┃
┃┃╱╱┃┃╱┃┃╭╮╰╯┃┃╱╰┫╰━━┫╰━╯┃
┃┃╱╭┫╰━╯┃┃╰╮┃┃┃╱╭┫╭━━┫╭╮╭╯
┃╰━╯┃╭━╮┃┃╱┃┃┃╰━╯┃╰━━┫┃┃╰╮
╰━━━┻╯╱╰┻╯╱╰━┻━━━┻━━━┻╯╰━╯`;

export function WELCOME(): string {
  return `
  <div style="text-align: center;">
    <a href="https://massifpress.com/legal">
      <img style="max-width: 90%; border: none" src="https://massifpress.com/_next/image?url=%2Fimages%2Flegal%2Fpowered_by_Lancer-01.svg&w=640&q=75" alt="${game.i18n.localize("lancer.welcome.alt")}">
    </a>
  </div>

  <p><a href="https://github.com/Eranziel/foundryvtt-lancer/blob/master/CHANGELOG.md">${game.i18n.localize("lancer.welcome.changelog")}</a></p>

  <p>${game.i18n.format("lancer.welcome.wiki", {
    faq: `<a href="https://github.com/Eranziel/foundryvtt-lancer/wiki/FAQ">${game.i18n.localize("lancer.welcome.faq")}</a>`,
    modules: `<a href="https://github.com/Eranziel/foundryvtt-lancer/wiki/Resources">${game.i18n.localize("lancer.welcome.recommended-modules")}</a>`
  })}</p>

  <p>@UUID[Compendium.lancer.lancer_info.JournalEntry.JDfVPzoWPOLyhCCa.JournalEntryPage.LVsmG9EfKH9VpVJX]{${game.i18n.localize("lancer.welcome.legal")}}</p>
  <p>@UUID[Compendium.lancer.lancer_info.JournalEntry.JDfVPzoWPOLyhCCa.JournalEntryPage.gotpldNfOwLxauXi]{${game.i18n.localize("lancer.welcome.migrating")}}</p>
  `;
}

export const LANCER = {
  ASCII,
  log_prefix: "LANCER |",
  setting_migration_version: "systemMigrationVersion",
  setting_core_data: "coreDataVersion",
  setting_lcps: "installedLCPs",
  setting_stock_icons: "keepStockIcons",
  // setting_welcome: "hideWelcome", // Deprecated as of v2.7.0
  setting_floating_damage_numbers: "floatingNumbers",
  setting_ui_theme: "uiTheme",
  setting_pause_icon: "pauseIcon",
  setting_compcon_login: "compconLogin",
  setting_status_icons: "statusIconConfig",
  setting_automation: "automationOptions",
  setting_automation_switch: "automationSwitch",
  setting_automation_attack: "attackSwitch", // Deprecated
  setting_scan_outputs: "scanOutputs",
  setting_actionTracker: "actionTracker",
  setting_combat_appearance: "combat-tracker-appearance",
  setting_combat_sort: "combat-tracker-sort",
  setting_pilot_oc_heat: "autoOCHeat",
  setting_overkill_heat: "autoOKillHeat",
  setting_auto_structure: "autoCalcStructure",
  setting_dsn_setup: "dsnSetup",
  setting_square_grid_diagonals: "squareGridDiagonals",
  setting_tag_config: "tagConfig",
  setting_simple_fonts: "simpleFonts",
  // setting_120: "warningFor120", // Old setting, currently unused.
  // setting_beta_warning: "warningForBeta", // Old setting, currently unused.
} as const;

// Convenience for mapping item/actor types to localized names
export function friendly_entrytype_name(type: LancerItemType | LancerActorType, count?: number): string {
  const plural = (count ?? 1) > 1;
  const variant = plural ? "plural" : "singular";
  const key = `lancer.document-type.${type}.${variant}`;
  const localized = game.i18n.localize(key);
  if (localized !== key) return localized;
  return game.i18n.format(`lancer.document-type.unknown.${variant}`, { type });
}

// TODO: const MACRO_ICONS

export function TypeIcon(type: EntryType, macro?: boolean): string {
  const docType = ACTOR_TYPES.includes(type) ? "Actor" : "Item";
  const img = getDocumentClass(docType).getDefaultArtwork({ type }).img;
  return img;
}

// A substitution method that replaces the first argument IFF it is an img that we don't think should be preserved, and if the trimmed replacement string is truthy
export function replaceDefaultResource(
  current: string | null | undefined,
  ...replacements: Array<string | null>
): string {
  if (!current?.trim() || current.includes("systems/lancer") || current == "icons/svg/mystery-man.svg") {
    for (let replacement of replacements) {
      // If no replacement, skip
      if (!replacement?.trim()) {
        continue;
      }

      // If empty or from system path or mystery man, replace
      return replacement;
    }
    return current || ""; // We've got nothing
  }

  // Otherwise keep as is
  return current;
}
