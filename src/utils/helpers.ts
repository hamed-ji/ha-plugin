import type { HomeAssistant } from 'custom-card-helpers';
import type { CustomCardInfo, EntityState } from '../types';

/** Newer HA versions expose a locale-aware formatter on the hass object. */
type HassWithFormatter = HomeAssistant & {
  formatEntityState?: (stateObj: EntityState) => string;
};

/** Register a card so it appears in the dashboard "Add card" picker. */
export function registerCard(info: CustomCardInfo): void {
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === info.type)) {
    window.customCards.push(info);
  }
}

/** Dispatch an event the way the HA frontend expects (bubbling across shadow DOM). */
export function fireEvent<T>(node: HTMLElement, type: string, detail: T): void {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
}

/** Friendly name of an entity, falling back to its entity_id. */
export function getEntityName(stateObj: EntityState): string {
  return (stateObj.attributes.friendly_name as string | undefined) ?? stateObj.entity_id;
}

/** Human-readable state, including unit of measurement when present. */
export function formatState(hass: HomeAssistant, stateObj: EntityState): string {
  const formatter = (hass as HassWithFormatter).formatEntityState;
  if (formatter) {
    return formatter(stateObj);
  }
  const unit = stateObj.attributes.unit_of_measurement as string | undefined;
  return unit ? `${stateObj.state} ${unit}` : stateObj.state;
}
