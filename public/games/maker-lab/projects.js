/* Maker Lab projects, part 1. Units: 1 = about 10 cm. The table top is y = 0.
   Part keys: k shape, a size, p position, r rotation (degrees), c colour, o opacity, s first step shown, h step it hides at,
   f fly-in offset (0 = no fly), an animation, g group, lb label. Steps: step 0 = materials, the last step = "Try it!". */
(function () {
const CATS = {
  green: { name: 'Green Earth', icon: '🌱', color: '#2fa85a' },
  care: { name: 'Caring Hands', icon: '💛', color: '#f59e0b' },
  science: { name: 'Science & Maths', icon: '🔬', color: '#3a8bff' },
  tech: { name: 'Tech & Machines', icon: '⚙️', color: '#8b5cf6' },
};
const LV = { 1: 'LKG – UKG', 2: 'Class 1 – 3', 3: 'Class 4 – 5' };
// helpers
const bot = (p, o) => Object.assign({ k: 'bottle', a: [3, .45, 0, 1], p, cap: true }, o);
const cyl = (r, h, p, c, o) => Object.assign({ k: 'cyl', a: [r, r, h], p, c }, o);
const box = (w, h, d, p, c, o) => Object.assign({ k: 'box', a: [w, h, d], p, c }, o);
const sph = (r, p, c, o) => Object.assign({ k: 'sph', a: [r], p, c }, o);
const lab = (text, p, s, o) => Object.assign({ k: 'label', text, p, s, h: s + 1, f: 0 }, o);
const tube = (pts, c, o) => Object.assign({ k: 'tube', a: pts, c }, o);
const cutRing = (y, r, s, p) => ({ k: 'torus', a: [r, .025], p: [p ? p[0] : 0, y, p ? p[2] : 0], r: [90, 0, 0], c: '#ff3b5c', s, h: s + 1, f: 0, an: { t: 'pulse', c: '#ff3b5c' } });
const hole = (p, s) => sph(.06, p, '#ff3b5c', { s, h: s + 1, f: 0, an: { t: 'pulse', c: '#ff3b5c', s: .4 } });
function plant(x, y, z, s, h, o) { h = h || .7; o = o || {}; const an = { t: 'grow', at: o.at, dur: 2 }; const c = o.c || '#3fb24a';
  const out = [cyl(.025, h, [x, y + h / 2, z], '#2f8a3a', { s, f: 0, an: { t: 'grow', ax: 'y', h, at: o.at, dur: 1.6 } })];
  [[-.5, .55], [.5, .75], [-.4, .95]].forEach(([dx, k], i) => out.push({ k: 'leaf', a: [.28, .4], p: [x, y + h * k, z], r: [0, i * 70, dx * 60], c, s, f: 0, an }));
  if (o.flower) out.push(sph(.1, [x, y + h + .05, z], o.flower, { s, f: 0, an }));
  return out; }
const seedsOn = (cx, cy, cz, n, rad, s, c) => [...Array(n)].map((_, i) => sph(.035, [cx + Math.cos(i * 2.4) * rad * ((i % 3) + 1) / 3, cy, cz + Math.sin(i * 2.4) * rad * ((i % 3) + 1) / 3], c || '#c9a35a', { s, f: 0 }));
window.MAKER_CATS = CATS;
window.MAKER_HELP = { CATS, LV, bot, cyl, box, sph, lab, tube, cutRing, hole, plant, seedsOn };
const PROJ = window.MAKER_PROJECTS = [];
const add = p => { p.cls = LV[p.lvl]; p.lvl = String(p.lvl); PROJ.push(p); };

// 1 ---------------------------------------------------------------
add({ id: 'bird-feeder', title: 'Bottle Bird Feeder', emoji: '🐦', cat: 'care', lvl: 1, time: '20 min', blurb: 'Feed hungry birds with a bottle and two old spoons.',
  need: [['🧴', '1 empty plastic bottle with its cap'], ['🥄', '2 old wooden spoons or thick ice-cream sticks'], ['🧵', 'Strong string'], ['🌾', 'Bird seeds, broken rice or millet']],
  safety: 'An adult makes the holes. Hang the feeder where cats cannot reach it.',
  steps: [
    { t: 'Collect your waste materials: a bottle, two old wooden spoons, string and some seeds.' },
    { t: 'Wash the bottle and let it dry. Peel off the label.' },
    { t: 'Ask an adult to make 4 small holes: two across from each other near the bottom, and two higher up, turned the other way.', adult: true, tip: 'Make the hole on the scoop side a little bigger, so seeds can roll out.' },
    { t: 'Push each spoon through two holes. The round scoop sticks out on one side.' },
    { t: 'Tie the string tightly around the bottle neck. Leave a long piece for hanging.' },
    { t: 'Fill the bottle with seeds through the top and close the cap.' },
    { t: 'Hang it on a branch. Seeds roll into the spoons and the birds come to eat!' }],
  why: 'Gravity pulls the seeds down. When a bird eats from a spoon, more seeds slide out of the bigger hole to fill it again. This is called a gravity feeder.',
  unique: ['Paint the bottle like a little house and add a roof cut from a juice carton.', 'Hang a second feeder full of water with a small lid as a dish, so birds can drink in hot summers.', 'Keep a bird diary: draw each bird that visits and count them every day for a week.'],
  show: '"My feeder uses gravity to give birds food all day. Birds find it hard to get food in cities and in hot summers. I made it from a bottle that would have been thrown away."',
  parts: [
    bot([-1.4, 0, .2], { s: 0, h: 1, f: 0 }), box(1.4, .04, .12, [.6, .03, .7], '#d8a25a', { s: 0, h: 1, f: 0 }), box(1.4, .04, .12, [.6, .03, 1.0], '#d8a25a', { s: 0, h: 1, f: 0 }),
    { k: 'torus', a: [.2, .04], p: [1.6, .05, -.6], r: [90, 0, 0], c: '#e9d9b0', s: 0, h: 1, f: 0 }, { k: 'cyl', a: [.45, .35, .3], p: [.6, .15, -.6], c: '#f2f2f2', s: 0, h: 1, f: 0, open: true, ds: true }, ...seedsOn(.6, .28, -.6, 14, .3, 0).map(x => Object.assign(x, { h: 1 })),
    lab('bottle', [-1.4, 3.4, .2], 0), lab('2 spoons', [.6, .5, 1.3], 0), lab('seeds', [.6, .7, -.6], 0),
    bot([0, 0, 0], { s: 1 }),
    hole([.45, 1.0, 0], 2), hole([-.45, 1.0, 0], 2), hole([0, 1.6, .45], 2), hole([0, 1.6, -.45], 2),
    box(1.7, .05, .12, [.25, 1.0, 0], '#d8a25a', { s: 3, f: [2.5, 0, 0] }), { k: 'sph', a: [.17], sc: [1.2, .45, 1], p: [1.15, 1.0, 0], c: '#d8a25a', s: 3, f: [2.5, 0, 0], half: true, r: [180, 0, 0], ds: true },
    box(.12, .05, 1.7, [0, 1.6, -.25], '#c8904a', { s: 3, f: [0, 0, -2.5] }), { k: 'sph', a: [.17], sc: [1, .45, 1.2], p: [0, 1.6, -1.15], c: '#c8904a', s: 3, f: [0, 0, -2.5], half: true, r: [180, 0, 0], ds: true },
    { k: 'torus', a: [.17, .03], p: [0, 2.82, 0], r: [90, 0, 0], c: '#e9d9b0', s: 4 }, tube([[0, 2.85, 0], [.05, 3.3, 0], [0, 3.75, 0]], '#e9d9b0', { s: 4, w: .02 }),
    { k: 'cyl', a: [.42, .42, 1.2], p: [0, .62, 0], c: '#c9a35a', s: 5, f: 0, an: { t: 'grow', ax: 'y', h: 1.2 } }, ...seedsOn(1.15, 1.05, 0, 5, .1, 5), ...seedsOn(0, 1.65, -1.15, 5, .1, 5),
    cyl(.12, 6, [0, 3.85, 0], '#7a5230', { r: [0, 0, 90], s: 6, f: [0, 2, 0] }), ...[-2.4, -1.6, 1.7, 2.5].map((x, i) => ({ k: 'leaf', a: [.5, .7], p: [x, 3.9, 0], r: [0, i * 40, i % 2 ? -40 : 40], c: '#4caf50', s: 6, f: [0, 2, 0] })),
    sph(.17, [1.25, 1.33, 0], '#ffcf3f', { sc: [1.3, 1, 1], g: 'bird', s: 6 }), sph(.12, [1.4, 1.5, 0], '#ffcf3f', { g: 'bird', s: 6 }), { k: 'cone', a: [.04, .12], p: [1.55, 1.5, 0], r: [0, 0, -90], c: '#ff8c1a', g: 'bird', s: 6 },
    sph(.025, [1.47, 1.54, .09], '#222', { g: 'bird', s: 6 }), sph(.025, [1.47, 1.54, -.09], '#222', { g: 'bird', s: 6 }), { k: 'cone', a: [.08, .25], p: [1.0, 1.38, 0], r: [0, 0, 60], c: '#e0a020', g: 'bird', s: 6 }],
  groups: { bird: { an: { t: 'bob', amp: .05, at: 6, v: 2 } } } });

// 2 ---------------------------------------------------------------
add({ id: 'self-water-planter', title: 'Self-Watering Planter', emoji: '🪴', cat: 'green', lvl: 2, time: '25 min', blurb: 'A planter that drinks water by itself, so plants never dry out.',
  need: [['🧴', '1 plastic bottle with cap'], ['🧶', 'A thick cotton string or a strip of old cloth'], ['🟫', 'Soil'], ['🌱', 'A seed or a small plant'], ['💧', 'Water']],
  safety: 'An adult cuts the bottle and makes the hole in the cap.',
  steps: [
    { t: 'Collect a bottle, a cotton string, some soil and a seed.' },
    { t: 'Wash the bottle. Draw a line around it, a little above the middle.' },
    { t: 'Ask an adult to cut along the line.', adult: true },
    { t: 'Now you have two parts: a cup (bottom) and a funnel (top).' },
    { t: 'Ask an adult to make a hole in the cap. Push the cotton string through it so it hangs out on both sides.', adult: true },
    { t: 'Turn the top part upside down and sit it in the bottom part. The string hangs down.' },
    { t: 'Pour water into the bottom part. Fill the top part with soil.' },
    { t: 'Plant your seed and wait. The string drinks water up to the soil, so your plant waters itself!' }],
  why: 'Water climbs up the cotton string all by itself. This is called capillary action, the same way water climbs up a tissue when you dip one corner. The soil takes only the water it needs.',
  unique: ['Paint a funny face on the bottom part, and the plant becomes its hair!', 'Make three planters to test: cotton string, cloth strip and no string. Which plant stays happiest?', 'Grow something you can eat, like methi (fenugreek), mint or coriander.'],
  show: '"My planter waters itself, so we waste less water and the plant never gets too dry. Water climbs the wick by capillary action."',
  parts: [
    bot([-1, 0, 0], { s: 0, h: 1, f: 0 }), { k: 'torus', a: [.22, .05], p: [.5, .05, .7], r: [90, 0, 0], c: '#f3efe2', s: 0, h: 1, f: 0 }, box(.8, .5, .6, [.7, .25, -.6], '#7a5230', { s: 0, h: 1, f: 0 }),
    lab('bottle', [-1, 3.4, 0], 0), lab('cotton string', [.5, .45, .7], 0), lab('soil', [.7, .8, -.6], 0),
    bot([0, 0, 0], { s: 1, h: 3 }), cutRing(1.8, .47, 1), cutRing(1.8, .47, 2),
    bot([-.8, 0, 0], { a: [3, .45, 0, .6], cap: false, s: 3, h: 5, f: [.8, 0, 0] }), bot([.8, -1.8, 0], { a: [3, .45, .6, 1], s: 3, h: 5, f: [-.8, 1.8, 0] }),
    tube([[.8, .6, 0], [.8, 1.25, 0], [.85, 1.75, 0]], '#f3efe2', { s: 4, h: 5, w: .03 }),
    bot([0, 0, 0], { a: [3, .45, 0, .6], cap: false, s: 5 }), bot([0, 3.4, 0], { a: [3, .45, .6, 1], r: [180, 0, 0], s: 5, f: [0, 1.5, 0] }),
    tube([[0, 1.3, 0], [0, .4, 0], [.08, .08, .05], [.2, .06, .1]], '#f3efe2', { s: 5, w: .03 }),
    { k: 'cyl', a: [.42, .42, .7], p: [0, .36, 0], c: '#4fb3ff', o: .55, s: 6, f: 0, an: { t: 'grow', ax: 'y', h: .7 } },
    { k: 'cyl', a: [.42, .2, .9], p: [0, 1.15, 0], c: '#6b4a2b', s: 6, f: [0, 1.5, 0] },
    ...plant(0, 1.6, 0, 7, .8),
    { k: 'sph', a: [.01], p: [.05, .1, .05], s: 7, f: 0, an: { t: 'drops', path: [[0, .4, 0], [0, 1.2, 0]], c: '#7cc8ff', every: .35, dur: 1.6, size: .04 } }] });

// 3 ---------------------------------------------------------------
add({ id: 'vertical-garden', title: 'Hanging Bottle Garden', emoji: '🌿', cat: 'green', lvl: 2, time: '40 min', blurb: 'Grow herbs on a wall with bottles hanging one above another.',
  need: [['🧴', '3 plastic bottles with caps'], ['🪢', '2 long ropes or old cloth strips'], ['🪵', 'A stick, hook or window grill'], ['🟫', 'Soil'], ['🌱', 'Mint, coriander or flower seeds']],
  safety: 'An adult cuts the windows and makes the holes.',
  steps: [
    { t: 'Collect 3 bottles, 2 long ropes, soil and some seeds.' },
    { t: 'Lay the bottles on their side, caps on.' },
    { t: 'Ask an adult to cut a long window in the top side of each bottle.', adult: true },
    { t: 'Ask an adult to make holes near both ends of each bottle. Thread the two ropes through, with a knot under each bottle.', adult: true },
    { t: 'Hang the ropes from a stick, a hook or a window grill.' },
    { t: 'Fill every bottle with soil. Make 2 tiny holes underneath for extra water to drip out.' },
    { t: 'Plant your seeds. Water the top bottle: the extra water drips down to the bottles below!' }],
  why: 'The plants grow up instead of out, so even a tiny balcony can be a garden. Water from the top bottle drips down to feed the next one, so no water is wasted.',
  unique: ['Give each bottle a name tag: "Mint", "Tulsi", "Marigold".', 'Paint the bottles in rainbow colours, or make a smiling face on each one.', 'Measure your plants every Sunday and draw a growth chart.'],
  show: '"This garden saves space and water. Water drips from the top bottle to the next, so one watering feeds all three. Growing plants makes the air cleaner."',
  parts: [
    bot([-1, 0, 0], { s: 0, h: 1, f: 0 }), { k: 'torus', a: [.3, .06], p: [.6, .06, .6], r: [90, 0, 0], c: '#c8a070', s: 0, h: 1, f: 0 }, box(.8, .5, .6, [.7, .25, -.6], '#7a5230', { s: 0, h: 1, f: 0 }),
    lab('3 bottles', [-1, 3.4, 0], 0), lab('rope', [.6, .4, .6], 0), lab('soil', [.7, .8, -.6], 0),
    ...[1, 2.3, 3.6].flatMap((y, i) => [
      bot([-1.5, y, 0], { r: [0, 0, -90], s: 1, f: [0, 1 + i * .3, 0] }),
      { k: 'box', a: [1.8, .03, .5], p: [-.25, y + .44, 0], c: '#ff3b5c', o: .7, s: 2, h: 3, f: 0, an: { t: 'pulse', c: '#ff3b5c' } },
      { k: 'box', a: [1.8, .02, .5], p: [-.25, y + .45, 0], c: '#2a3a2a', o: .5, s: 3, f: 0 },
      { k: 'box', a: [1.8, .3, .62], p: [-.25, y + .1, 0], c: '#6b4a2b', s: 5, f: [0, 1, 0] },
      sph(.08, [-1.6, y - .5, 0], '#c8a070', { s: 3, f: 0 }), sph(.08, [1.6, y - .5, 0], '#c8a070', { s: 3, f: 0 }),
      ...plant(-.8, y + .3, 0, 6, .6), ...plant(.3, y + .3, 0, 6, .7, { flower: i === 0 ? '#ff6aa2' : null })]),
    tube([[-1.6, .5, 0], [-1.6, 4.9, 0]], '#c8a070', { s: 3, w: .03 }), tube([[1.6, .5, 0], [1.6, 4.9, 0]], '#c8a070', { s: 3, w: .03 }),
    cyl(.1, 4.2, [0, 4.95, 0], '#7a5230', { r: [0, 0, 90], s: 4, f: [0, 1.5, 0] }),
    { k: 'sph', a: [.01], p: [.6, 3.15, 0], s: 6, f: 0, an: { t: 'drops', to: [.6, 2.75, 0], every: .4, dur: .6 } },
    { k: 'sph', a: [.01], p: [.6, 1.85, 0], s: 6, f: 0, an: { t: 'drops', to: [.6, 1.45, 0], every: .4, dur: .6 } },
    { k: 'sph', a: [.01], p: [-.3, 4.6, 0], s: 6, f: 0, an: { t: 'drops', to: [-.3, 4.05, 0], every: .25, dur: .5, spread: [.6, 0, .2] } }],
  view: [25, 12] });

// 4 ---------------------------------------------------------------
add({ id: 'egg-tray-seeds', title: 'Egg Tray Seed Starter', emoji: '🥚', cat: 'green', lvl: 1, time: '15 min', blurb: 'Turn an egg tray into tiny pots for baby plants.',
  need: [['🥚', '1 paper egg tray'], ['🟫', 'Soil'], ['🌱', 'Seeds: beans, methi, mustard or flowers'], ['💦', 'A spray bottle or a spoon for water']],
  safety: 'Wash your hands after touching soil.',
  steps: [
    { t: 'Collect a paper egg tray, soil, seeds and water.' },
    { t: 'Open the egg tray on the table.' },
    { t: 'Fill every little cup with soil. Press it gently.' },
    { t: 'Push 2 seeds into each cup with your finger.' },
    { t: 'Sprinkle a little water every day. Keep it near a sunny window.' },
    { t: 'Watch the sprouts grow! Later, tear the cups apart and plant each one in the ground. The paper cup melts into the soil.' }],
  why: 'Seeds need water, air and warmth to wake up and sprout, and then sunlight to grow. The paper tray is made from plants too, so it rots away in the soil and becomes food for your plant.',
  unique: ['Write each seed\'s name on a toothpick flag and stick it in its cup.', 'Do a race: which seed sprouts first, a bean, a methi seed or a mustard seed?', 'Put one tray in the dark and one in the sun. What changes?'],
  show: '"I used an egg tray instead of plastic pots. When the plants are big, I plant the whole cup, because paper breaks down in the soil."',
  parts: [
    { k: 'box', a: [2.4, .1, 1.6], p: [0, .05, 0], c: '#d8cbb0', s: 0, f: 0 },
    ...[-.8, 0, .8].flatMap(x => [-.4, .4].map(z => ({ k: 'cyl', a: [.33, .24, .35], p: [x, .27, z], c: '#d8cbb0', open: true, ds: true, s: 0, f: 0 }))),
    box(.8, .5, .6, [2, .25, -.4], '#7a5230', { s: 0, h: 1, f: 0 }), lab('egg tray', [0, .8, .8], 0), lab('soil', [2, .8, -.4], 0),
    ...[-.8, 0, .8].flatMap(x => [-.4, .4].map(z => ({ k: 'cyl', a: [.31, .31, .06], p: [x, .42, z], c: '#6b4a2b', s: 2, f: [0, .8, 0] }))),
    ...[-.8, 0, .8].flatMap(x => [-.4, .4].flatMap(z => [sph(.04, [x - .08, .46, z], '#e8d07a', { s: 3, f: [0, .5, 0] }), sph(.04, [x + .08, .46, z + .05], '#e8d07a', { s: 3, f: [0, .5, 0] })])),
    { k: 'sph', a: [.4], p: [2.2, 2.8, -1.5], c: '#ffd23b', glow: '#ffb703', s: 4, f: 0, nofit: true },
    { k: 'sph', a: [.01], p: [0, 1.6, 0], s: 4, f: 0, an: { t: 'drops', to: [0, .45, 0], spread: [2, 0, 1], every: .12, dur: .7 } },
    ...[-.8, 0, .8].flatMap(x => [-.4, .4].flatMap(z => plant(x, .44, z, 5, .45 + Math.abs(x) * .1)))],
  view: [30, 35] });

// 5 ---------------------------------------------------------------
add({ id: 'compost-bottle', title: 'Compost in a Bottle', emoji: '🪱', cat: 'green', lvl: 2, time: '20 min + 4 weeks', blurb: 'Watch kitchen waste turn into rich soil for plants.',
  need: [['🧴', '1 big plastic bottle'], ['🟫', 'Soil'], ['🍂', 'Dry leaves'], ['🥕', 'Vegetable and fruit peels (no cooked food)'], ['💧', 'A little water']],
  safety: 'An adult cuts the bottle and makes the air holes. Wash your hands after.',
  steps: [
    { t: 'Collect a big bottle, soil, dry leaves and vegetable peels.' },
    { t: 'Ask an adult to cut off the top of the bottle. Keep the top to use as a lid.', adult: true },
    { t: 'Ask an adult to poke small holes in the sides, so air can get in.', adult: true },
    { t: 'Put a layer of soil at the bottom.' },
    { t: 'Add a layer of dry leaves (brown waste).' },
    { t: 'Add a layer of vegetable peels (green waste). Sprinkle a little water.' },
    { t: 'Add soil on top, then put the lid back on.' },
    { t: 'Keep it in the shade and shake it gently every few days. In 4 to 6 weeks it turns into dark, crumbly compost!' }],
  why: 'Tiny living things like bacteria, fungi and earthworms eat the peels and leaves and turn them into compost, a natural food for plants. Mixing green waste and brown waste, with a little air and water, keeps them busy and happy.',
  unique: ['Take a photo every week and make a "compost diary" to show at school.', 'Make two bottles: one with holes and one without. Which one smells better and works faster?', 'Use your compost to grow the seeds from the Egg Tray Seed Starter.'],
  show: '"Almost half of the rubbish from our kitchens is food waste. Instead of throwing it away, my bottle turns it into compost that feeds plants."',
  parts: [
    bot([-1, 0, 0], { s: 0, h: 1, f: 0 }), box(.7, .4, .5, [.7, .2, .7], '#6b4a2b', { s: 0, h: 1, f: 0 }), ...[[.4, -.6, '#c0782a'], [.9, -.5, '#e0a050'], [1.2, .2, '#ff8c1a'], [1.4, -.2, '#7ac043']].map(([x, z, c]) => ({ k: 'leaf', a: [.3, .45], p: [x, .03, z], r: [-90, 0, x * 90], c, s: 0, h: 1, f: 0 })),
    lab('bottle', [-1, 3.4, 0], 0), lab('soil', [.7, .7, .7], 0), lab('leaves + peels', [1, .5, -.4], 0),
    bot([0, 0, 0], { s: 1, h: 2 }), cutRing(2.25, .47, 1),
    bot([0, 0, 0], { a: [3, .45, 0, .75], cap: false, s: 2, h: 7 }), bot([1.3, -2.25, 0], { a: [3, .45, .75, 1], s: 2, h: 7 }),
    ...[[.45, .5, 0], [-.45, .9, 0], [0, 1.3, .45], [0, .7, -.45], [.32, 1.6, .32]].map(p => hole(p, 2)),
    { k: 'cyl', a: [.42, .42, .4], p: [0, .21, 0], c: '#6b4a2b', s: 3, h: 7, f: [0, 2, 0] }, lab('soil', [.9, .25, 0], 3),
    { k: 'cyl', a: [.42, .42, .35], p: [0, .59, 0], c: '#b0682a', s: 4, h: 7, f: [0, 2, 0] }, lab('dry leaves', [1, .6, 0], 4),
    { k: 'cyl', a: [.42, .42, .35], p: [0, .95, 0], c: '#7ac043', s: 5, h: 7, f: [0, 2, 0] }, ...[[.2, .95, .3, '#ff8c1a'], [-.25, .95, .28, '#ffd23b'], [.32, .95, -.15, '#e0503a']].map(([x, y, z, c]) => sph(.08, [x, y, z], c, { s: 5, h: 7, f: [0, 2, 0] })), lab('peels', [1, .95, 0], 5),
    { k: 'sph', a: [.01], p: [0, 2, 0], s: 5, h: 6, f: 0, an: { t: 'drops', to: [0, 1.1, 0], spread: [.6, 0, .6], every: .1, dur: .5 } },
    { k: 'cyl', a: [.42, .42, .3], p: [0, 1.28, 0], c: '#6b4a2b', s: 6, h: 7, f: [0, 2, 0] },
    bot([0, 0, 0], { a: [3, .45, 0, .75], cap: false, s: 6 }), bot([0, 0, 0], { a: [3, .45, .75, 1], s: 6, f: [0, 1, 0] }),
    { k: 'cyl', a: [.42, .42, 1.2], p: [0, .61, 0], c: '#3a2614', s: 7, f: 0 }, lab('compost!', [1, 1, 0], 7, { h: 99 }),
    tube([[-.15, 1.0, .41], [-.05, 1.05, .42], [.05, .98, .42], [.15, 1.04, .41]], '#ff8fa8', { s: 7, w: .035, an: { t: 'bob', amp: .03, v: 2 } })],
  view: [30, 18] });

// 6 ---------------------------------------------------------------
add({ id: 'rainwater-harvest', title: 'Rainwater Harvesting House', emoji: '🌧️', cat: 'green', lvl: 3, time: '45 min', blurb: 'A model house that saves every drop of rain in a tank.',
  need: [['📦', 'A small cardboard box (the house)'], ['🗂️', 'A piece of card for the roof'], ['🥤', '3 drinking straws (gutter and pipe)'], ['🧴', 'A small bottle (the tank)'], ['🔵', 'A bottle cap (the tap)'], ['💦', 'A spray bottle']],
  safety: 'An adult cuts the straws and bottle. Use a glue gun only with an adult.',
  steps: [
    { t: 'Collect a small box, card, straws, a small bottle and a bottle cap.' },
    { t: 'Make a house from the cardboard box. Draw a door and windows.' },
    { t: 'Fold the card into a sloping roof and stick it on top.' },
    { t: 'Ask an adult to cut a straw in half along its length. Stick it under the edge of the roof as a gutter, a little sloped.', adult: true },
    { t: 'Join a second straw to the end of the gutter as a pipe going down.' },
    { t: 'Make the tank from a cut bottle. Add a bottle cap near the bottom as the tap.', adult: true },
    { t: 'Make it rain with a spray bottle! Water runs off the roof, along the gutter, down the pipe and into the tank.' }],
  why: 'Roofs catch a lot of rain. Instead of letting it run away into drains, we can store it to water plants, clean floors and refill the water under the ground. Many cities in India now ask every new building to collect rainwater.',
  unique: ['Add a small filter of cotton and sand at the top of the tank, just like real systems.', 'Draw a scale on the tank and measure how much "rain" you saved in one minute.', 'Make a second pipe that carries extra water to a garden bed of moss or grass.'],
  show: '"Every year a lot of rain runs away while people are short of water in summer. My house collects rainwater from the roof and stores it in a tank. This is called rainwater harvesting."',
  parts: [
    box(1, .7, .8, [-1.5, .35, .8], '#c8a27a', { s: 0, h: 1, f: 0 }), box(1.2, .02, .9, [0, .02, .9], '#e8d8b8', { s: 0, h: 1, f: 0 }), ...[0, .15, .3].map(z => cyl(.04, 1.4, [1.2, .05, .5 + z], '#ff8fb8', { r: [0, 0, 90], s: 0, h: 1, f: 0 })), bot([1.6, 0, -1], { a: [1.8, .35, 0, 1], s: 0, h: 1, f: 0 }),
    lab('box', [-1.5, 1, .8], 0), lab('straws', [1.2, .4, .65], 0), lab('small bottle', [1.6, 2.2, -1], 0),
    box(2, 1.4, 1.6, [0, .7, 0], '#e8c49a', { s: 1 }), box(.45, .8, .02, [-.4, .4, .81], '#8a5a3a', { s: 1, f: 0 }), box(.4, .35, .02, [.45, .8, .81], '#9ad8ff', { s: 1, f: 0 }),
    { k: 'prism', a: [2.6, .8, 1.8], p: [0, 1.4, 0], c: '#d0503a', s: 2 },
    { k: 'cyl', a: [.08, .08, 1.9], p: [1.32, 1.36, 0], r: [90, 0, 0], c: '#7ac8ff', o: .75, s: 3, f: [1.5, 0, 0] },
    tube([[1.32, 1.36, .95], [1.32, 1.2, 1.15], [1.55, .95, 1.45], [1.7, .9, 1.6]], '#7ac8ff', { s: 4, w: .06 }),
    bot([1.7, 0, 1.6], { a: [1.6, .42, 0, .55], cap: false, s: 5 }), cyl(.07, .2, [2.15, .15, 1.6], '#2f80ed', { r: [0, 0, 90], s: 5 }), { k: 'cyl', a: [.15, .12, .2], p: [2.4, .1, 1.6], c: '#f2f2f2', open: true, ds: true, s: 5 },
    { k: 'cyl', a: [.4, .4, .7], p: [1.7, .36, 1.6], c: '#4fb3ff', o: .55, s: 6, f: 0, an: { t: 'grow', ax: 'y', h: .7, dur: 4 } },
    ...[-1, -.3, .4, 1].map(x => sph(.45, [x, 3.6, 0], '#ffffff', { s: 6, f: [0, 1, 0], nofit: true })),
    { k: 'sph', a: [.01], p: [0, 3.3, 0], s: 6, f: 0, an: { t: 'drops', to: [0, 1.6, 0], spread: [2.4, 0, 1.5], every: .06, dur: .6 } },
    { k: 'sph', a: [.01], p: [1.32, 1.36, -.9], s: 6, f: 0, an: { t: 'drops', path: [[1.32, 1.36, .95], [1.32, 1.2, 1.15], [1.55, .95, 1.45], [1.7, .5, 1.6]], every: .15, dur: 1.4 } }],
  view: [40, 22] });
})();
