import { BATTERY_CARD_NAME, CARD_VERSION, EXAMPLE_CARD_NAME } from './const';
import { registerCard } from './utils/helpers';

// Import every card here so it ends up in the bundle.
import './cards/example-card/example-card';
import './cards/battery-card/battery-card';

console.info(
  `%c HA-PLUGIN %c v${CARD_VERSION} `,
  'color: white; background: #03a9f4; font-weight: 700;',
  'color: #03a9f4; background: white; font-weight: 700;',
);

registerCard({
  type: EXAMPLE_CARD_NAME,
  name: 'Example Card',
  description: 'Shows an entity with its icon, name and state.',
  preview: true,
});

registerCard({
  type: BATTERY_CARD_NAME,
  name: 'Battery Card',
  description: 'Shows a battery level with a colour band and its charging / discharging power.',
  preview: true,
});
