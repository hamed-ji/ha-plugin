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

export interface WashingMachineCardConfig extends LovelaceCardConfig {
  type: string;
  entity: string;
  remaining_time_entity?: string;
  name?: string;
  tap_action?: ActionConfig;
}

export interface BooleanStatusCardConfig extends LovelaceCardConfig {
  type: string;
  entity: string;
  /** Icon name: an SVG file in src/cards/boolean-status-card/icons/ (without `.svg`). */
  icon: string;
  animation?: 'solid' | 'blink' | 'vibrate';
  tap_action?: ActionConfig;
}

export interface TvCardConfig extends LovelaceCardConfig {
  type: string;
  entity: string;
  name?: string;
  show_media?: boolean;
  show_volume?: boolean;
  tap_action?: ActionConfig;
}

declare global {
  interface Window {
    customCards?: CustomCardInfo[];
  }
}
