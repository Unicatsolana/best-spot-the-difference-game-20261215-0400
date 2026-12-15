// The three scenes, easiest first. Each difference names the spot a
// player must click (scene coordinates, 560 x 420) and how forgiving
// the click radius is. The painters read the same ids to draw the twin.
import { paintHarbor } from './paint-harbor.js';
import { paintCafe } from './paint-cafe.js';
import { paintMarket } from './paint-market.js';

export const SCENES = [
  {
    id: 'harbor',
    name: 'Harbor at Dawn',
    paint: paintHarbor,
    seconds: 150,
    intro: 'Eight little lies are hiding in the twin.',
    differences: [
      { id: 'gull-gone', x: 95, y: 72, r: 34, found: 'A gull slipped away.' },
      { id: 'flag-color', x: 238, y: 110, r: 30, found: 'The pennant changed colour.' },
      { id: 'sail-patch', x: 257, y: 215, r: 34, found: 'Someone patched the sail.' },
      { id: 'lighthouse-stripes', x: 478, y: 196, r: 40, found: 'The lighthouse was repainted.' },
      { id: 'house-window', x: 445, y: 254, r: 28, found: 'The cottage window went dark.' },
      { id: 'sign-number', x: 71, y: 294, r: 40, found: 'Pier 9 is suddenly Pier 6.' },
      { id: 'crate-gone', x: 469, y: 334, r: 38, found: 'A crate walked off.' },
      { id: 'bucket-color', x: 322, y: 388, r: 30, found: 'The bucket turned yellow.' },
    ],
  },
  {
    id: 'cafe',
    name: 'The Corner Café',
    paint: paintCafe,
    seconds: 180,
    intro: 'Ten small changes, between the cups.',
    differences: [
      { id: 'clock-hands', x: 330, y: 82, r: 38, found: 'The clock tells another time.' },
      { id: 'menu-price', x: 480, y: 158, r: 34, found: 'The tart got expensive.' },
      { id: 'cup-gone', x: 118, y: 310, r: 30, found: 'A coffee vanished.' },
      { id: 'cat-bell', x: 228, y: 320, r: 28, found: 'The café cat lost its bell.' },
      { id: 'bulb-gone', x: 181, y: 42, r: 28, found: 'One string bulb is missing.' },
      { id: 'picture-sun', x: 230, y: 78, r: 30, found: 'The picture lost its sun.' },
      { id: 'lamp-off', x: 290, y: 74, r: 36, found: 'The middle lamp went out.' },
      { id: 'plant-pot', x: 516, y: 45, r: 32, found: 'The hanging pot changed colour.' },
      { id: 'jar-color', x: 470, y: 222, r: 28, found: 'That jam is a different flavour.' },
      { id: 'cushion-color', x: 279, y: 366, r: 32, found: 'The cushion was swapped.' },
    ],
  },
  {
    id: 'market',
    name: 'Night Market',
    paint: paintMarket,
    seconds: 210,
    intro: 'Thirteen changes under the lanterns. Good luck.',
    differences: [
      { id: 'lantern-color', x: 112, y: 120, r: 30, found: 'One lantern changed colour.' },
      { id: 'moon-flip', x: 478, y: 64, r: 38, found: 'The moon faces the other way.' },
      { id: 'fruit-swap', x: 71, y: 308, r: 38, found: 'Oranges became apples.' },
      { id: 'teapot-color', x: 472, y: 290, r: 34, found: 'The teapot changed colour.' },
      { id: 'steam-gone', x: 313, y: 268, r: 30, found: 'The pot stopped steaming.' },
      { id: 'star-gone', x: 90, y: 54, r: 28, found: 'The brightest star blinked out.' },
      { id: 'window-lit', x: 77, y: 149, r: 28, found: 'A rooftop window went dark.' },
      { id: 'banner-flag-gone', x: 478, y: 158, r: 30, found: 'A banner flag is missing.' },
      { id: 'awning-stripe', x: 110, y: 184, r: 42, found: 'The fruit awning was re-dyed.' },
      { id: 'sign-text', x: 313, y: 224, r: 34, found: 'NOODLES lost its S.' },
      { id: 'stool-gone', x: 272, y: 368, r: 30, found: 'A stool is missing.' },
      { id: 'sack-gone', x: 214, y: 380, r: 32, found: 'The grain sack vanished.' },
      { id: 'cat-eyes', x: 313, y: 382, r: 26, found: 'The market cat closed its eyes.' },
    ],
  },
];
