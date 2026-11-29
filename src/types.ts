import type { ActionConfig, HomeAssistant, LovelaceCardConfig } from 'custom-card-helpers';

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

export interface BatteryCardConfig extends LovelaceCardConfig {
  type: string;
  entity: string;
  charging_entity?: string;
  discharging_entity?: string;
  /** Maximum charging / discharging power in watts. Required with a power entity. */
  max_power?: number;
  name?: string;
  show_name?: boolean;
  show_percentage?: boolean;
  low_threshold?: number;
  high_threshold?: number;
  tap_action?: ActionConfig;
}

declare global {
  interface Window {
    customCards?: CustomCardInfo[];
  }
}
