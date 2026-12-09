import {
  BATTERY_CARD_NAME,
  BOOLEAN_STATUS_CARD_NAME,
  CARD_VERSION,
  TV_CARD_NAME,
  WASHING_MACHINE_CARD_NAME,
} from './const';
import { registerCard } from './utils/helpers';

// Import every card here so it ends up in the bundle.
import './cards/battery-card/battery-card';
import './cards/boolean-status-card/boolean-status-card';
import './cards/tv-card/tv-card';
import './cards/washing-machine-card/washing-machine-card';

console.info(
  `%c HA-PLUGIN %c v${CARD_VERSION} `,
  'color: white; background: #03a9f4; font-weight: 700;',
  'color: #03a9f4; background: white; font-weight: 700;',
);

registerCard({
  type: BATTERY_CARD_NAME,
  name: 'Battery Card',
  description: 'Shows a battery level with a colour band and its charging / discharging power.',
  preview: true,
});

registerCard({
  type: WASHING_MACHINE_CARD_NAME,
  name: 'Washing Machine Card',
  description:
    'Shows a washing machine with its on / off state, a spinning drum and the remaining time.',
  preview: true,
});

registerCard({
  type: BOOLEAN_STATUS_CARD_NAME,
  name: 'Boolean Status Card',
  description:
    'Shows an icon in full colour (optionally blinking or vibrating) while an on / off entity is on.',
  preview: true,
});

registerCard({
  type: TV_CARD_NAME,
  name: 'TV Card',
  description:
    'Controls a TV: power, a drawn TV whose screen shows what is playing, and volume buttons.',
  preview: true,
});
