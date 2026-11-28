import type { HomeAssistant, LovelaceCardConfig } from 'custom-card-helpers';

/** A single entity's state object, as found in `hass.states`. */
export type EntityState = HomeAssistant['states'][string];

/** Entry shown in the "Add card" picker of the dashboard editor. */
export interface CustomCardInfo {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}

export interface ExampleCardConfig extends LovelaceCardConfig {
  type: string;
  entity: string;
  name?: string;
  icon?: string;
  show_state?: boolean;
}

declare global {
  interface Window {
    customCards?: CustomCardInfo[];
  }
}
