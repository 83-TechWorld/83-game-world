/* Maker Lab projects, part 2 (see projects.js for the part format). */
(function () {
const { LV, bot, cyl, box, sph, lab, tube, cutRing, hole, plant } = window.MAKER_HELP;
const PROJ = window.MAKER_PROJECTS;
const add = p => { p.cls = LV[p.lvl]; p.lvl = String(p.lvl); PROJ.push(p); };
const CB = '#c8a27a', CB2 = '#b58a5e';

// 7 ---------------------------------------------------------------
add({ id: 'newspaper-bag', title: 'Newspaper Shopping Bag', emoji: '🛍️', cat: 'green', lvl: 2, time: '30 min', blurb: 'Say no to plastic with a strong bag folded from old newspaper.',
  need: [['📰', '2 big sheets of old newspaper'], ['🧴', 'Glue stick or flour paste'], ['✂️', 'Child-safe scissors'], ['🖍️', 'Crayons or old stickers']],
  steps: [
    { t: 'Collect old newspaper, glue, scissors and crayons.' },
    { t: 'Lay two sheets of newspaper on top of each other.' },
    { t: 'Fold them in half and glue the two sides together to make a tube.' },
    { t: 'Fold up the bottom and glue it flat. Now your bag can stand up.' },
    { t: 'Roll thin strips of newspaper into ropes. Glue them inside as handles.' },
    { t: 'Decorate it! Now you can go shopping without a plastic bag.' }],
  why: 'Plastic bags can take hundreds of years to break down and they harm animals. Paper is made from plants, so it breaks down in a few weeks. Reusing old newspaper means no new tree is cut for your bag.',
  unique: ['Make a set of three bags in different sizes: big, medium and small.', 'Use a comic page or a colourful magazine page for the outside layer.', 'Draw a message on it like "Bye Bye Plastic!" and give it to a shopkeeper.'],
  show: '"Plastic bags pollute our land and seas. My bag is made from newspaper we had already read. It is strong, it can be used again, and it is kind to the Earth."',
  parts: [
    ...[0, .02].map((y, i) => ({ k: 'box', a: [2.6, .01, 1.8], p: [i * .1, .01 + y, i * .08], r: [0, i * 4, 0], c: i ? '#efece2' : '#e2ded2', s: 0, h: 2, f: 0 })),
    ...[-.5, -.25, 0, .25, .5].map(z => box(1.6, .005, .06, [-.2, .04, z], '#9a9a9a', { s: 0, h: 2, f: 0 })), box(.5, .005, .5, [.7, .04, -.3], '#bdbdbd', { s: 0, h: 2, f: 0 }),
    lab('old newspaper', [0, .4, 0], 0), cyl(.08, .5, [1.8, .25, .6], '#ffd23b', { s: 0, h: 1, f: 0 }), lab('glue', [1.8, .7, .6], 0),
    { k: 'box', a: [1.6, 1.8, .02], p: [0, .95, .4], c: '#e8e4d8', s: 2, g: 'bag' }, { k: 'box', a: [1.6, 1.8, .02], p: [0, .95, -.4], c: '#e2ded2', s: 2, g: 'bag' },
    { k: 'box', a: [.02, 1.8, .8], p: [.8, .95, 0], c: '#ddd8ca', s: 2, g: 'bag' }, { k: 'box', a: [.02, 1.8, .8], p: [-.8, .95, 0], c: '#ddd8ca', s: 2, g: 'bag' },
    ...[.3, .7, 1.1, 1.5].map(y => box(1.3, .02, .005, [0, y, .415], '#a0a0a0', { s: 2, f: 0, g: 'bag' })),
    { k: 'box', a: [1.6, .04, .8], p: [0, .06, 0], c: '#d8d2c2', s: 3, g: 'bag', f: [0, -1, 0] },
    { k: 'torus', a: [.38, .045], arc: 180, p: [0, 1.85, .38], c: '#d8d0b8', s: 4, g: 'bag' }, { k: 'torus', a: [.38, .045], arc: 180, p: [0, 1.85, -.38], c: '#d8d0b8', s: 4, g: 'bag' },
    { k: 'star', a: [.22], p: [-.4, 1.2, .42], c: '#ffcf3f', s: 5, g: 'bag' }, { k: 'disc', a: [.2], p: [.4, .7, .42], c: '#2fc76a', s: 5, g: 'bag' }, { k: 'star', a: [.15], p: [.35, 1.35, .42], c: '#ff5a8a', s: 5, g: 'bag' }, { k: 'leaf', a: [.25, .4], p: [-.3, .45, .42], c: '#3fb24a', s: 5, g: 'bag' }],
  groups: { bag: { p: [0, 0, 0], an: { t: 'swing', ax: 'z', deg: 4, per: 2.4, at: 5 } } } });

// 8 ---------------------------------------------------------------
add({ id: 'pedal-dustbin', title: 'Foot Pedal Dustbin', emoji: '🗑️', cat: 'care', lvl: 3, time: '45 min', blurb: 'Open the lid with your foot: no dirty hands!',
  need: [['📦', 'A cardboard box with a flap lid'], ['📏', 'An old ruler or a long stick'], ['🧽', 'An eraser or a small block (the pivot)'], ['✏️', 'A pencil or thick stick (the pusher)'], ['🧱', '2 small blocks to raise the box'], ['🎨', 'Paint and tape']],
  safety: 'An adult makes the hole in the box.',
  steps: [
    { t: 'Collect a box with a flap, an old ruler, an eraser, a pencil and two small blocks.' },
    { t: 'Stand the box on two small blocks, so there is a gap underneath.' },
    { t: 'Tape the lid at the back so it opens like a door.' },
    { t: 'Ask an adult to make a small hole in the bottom, near the back. Push the pencil up through it.', adult: true },
    { t: 'Put the ruler under the box, resting on the eraser. One end sits under the pencil, and the other end sticks out in front. That is your pedal!' },
    { t: 'Paint it and label it "Dry waste" or "Wet waste".' },
    { t: 'Press the pedal with your foot. The pencil pushes the lid open, with no dirty hands!' }],
  why: 'The ruler is a lever and the eraser is its pivot, called the fulcrum. Pushing one end down lifts the other end up, which pushes the pencil and opens the lid. Levers help us move things with less effort, like a see-saw.',
  unique: ['Make two bins side by side, green for wet waste and blue for dry waste.', 'Add a bell that rings when the lid opens.', 'Draw pictures on each bin to show which waste goes inside.'],
  show: '"My dustbin opens with a foot pedal, so we do not touch the dirty lid and germs do not spread. It works with a lever, just like a see-saw."',
  parts: [
    box(1.2, .9, 1, [-1.6, .45, .3], CB, { s: 0, h: 1, f: 0 }), box(2.2, .05, .12, [.6, .03, .9], '#f0d060', { s: 0, h: 1, f: 0 }), box(.4, .2, .25, [.6, .1, .2], '#ff8fb8', { s: 0, h: 1, f: 0 }), cyl(.04, 1.6, [.8, .04, -.5], '#ffcf3f', { r: [0, 0, 90], s: 0, h: 1, f: 0 }),
    lab('box', [-1.6, 1.2, .3], 0), lab('old ruler', [.6, .35, .9], 0), lab('eraser', [.6, .5, .2], 0), lab('pencil', [.8, .35, -.5], 0),
    box(.25, .25, 1.4, [-.55, .125, 0], '#8a6a4a', { s: 1, f: 0 }), box(.25, .25, 1.4, [.55, .125, 0], '#8a6a4a', { s: 1, f: 0 }),
    box(1.4, .04, 1.2, [0, .27, 0], CB2, { s: 1 }), box(1.4, 1.6, .04, [0, 1.07, .6], CB, { s: 1 }), box(1.4, 1.6, .04, [0, 1.07, -.6], CB, { s: 1 }), box(.04, 1.6, 1.2, [.7, 1.07, 0], CB2, { s: 1 }), box(.04, 1.6, 1.2, [-.7, 1.07, 0], CB2, { s: 1 }),
    { k: 'box', a: [1.5, .05, 1.3], p: [0, 0, .65], c: '#a8805a', s: 2, g: 'lid' }, { k: 'box', a: [.3, .05, .2], p: [0, .03, 1.25], c: '#8a6a4a', s: 2, g: 'lid' },
    hole([0, .3, -.4], 3), { k: 'cyl', a: [.04, .04, 1.7], p: [0, 1.0, -.4], c: '#ffcf3f', s: 3, g: 'rod', f: [0, -1, 0] }, { k: 'cone', a: [.04, .1], p: [0, 1.9, -.4], c: '#f2c0a0', s: 3, g: 'rod', f: [0, -1, 0] },
    { k: 'prism', a: [.3, .14, .2], p: [0, 0, .25], r: [0, 90, 0], c: '#ff8fb8', s: 4 }, { k: 'box', a: [.18, .05, 2.2], p: [0, 0, .25], c: '#f0d060', s: 4, g: 'lever', f: [0, 0, 2] }, { k: 'box', a: [.4, .06, .35], p: [0, .04, 1.25], c: '#3a3a3a', s: 4, g: 'lever', f: [0, 0, 2] },
    { k: 'box', a: [1.42, .5, .02], p: [0, 1.2, .62], c: '#2fa85a', s: 5, f: 0 }, lab('Dry waste', [0, 1.2, .7], 5, { h: 99, size: .26 }), { k: 'box', a: [1.42, .15, .02], p: [0, .5, .62], c: '#2fa85a', s: 5, f: 0 }],
  groups: { lid: { p: [0, 1.88, -.62], an: { t: 'swing', ax: 'x', deg: -55, per: 2.6, at: 6 } }, rod: { p: [0, 0, 0], an: { t: 'slide', d: [0, .22, 0], per: 2.6, at: 6 } }, lever: { p: [0, .15, .25], an: { t: 'swing', ax: 'x', deg: 7, per: 2.6, at: 6 } } },
  view: [40, 20] });

// 9 ---------------------------------------------------------------
add({ id: 'water-filter', title: 'Bottle Water Filter', emoji: '💧', cat: 'science', lvl: 2, time: '30 min', blurb: 'Turn muddy water clearer with sand, stones and charcoal.',
  need: [['🧴', '1 plastic bottle'], ['☁️', 'Cotton wool'], ['⚫', 'Crushed charcoal (from a cold chulha or barbecue)'], ['🏖️', 'Fine sand and coarse sand'], ['🪨', 'Small stones (gravel)'], ['🟤', 'Muddy water']],
  safety: 'An adult cuts the bottle. The water comes out cleaner, but it is NOT safe to drink.',
  steps: [
    { t: 'Collect a bottle, cotton, charcoal, two kinds of sand, small stones and some muddy water.' },
    { t: 'Ask an adult to cut the bottle into two parts, a bit above the middle.', adult: true },
    { t: 'Take off the cap. Turn the top part upside down and sit it in the bottom part.' },
    { t: 'Push a ball of cotton into the neck.' },
    { t: 'Add a layer of crushed charcoal.' },
    { t: 'Add a layer of fine sand, then a layer of coarse sand.' },
    { t: 'Add small stones on top.' },
    { t: 'Pour muddy water in slowly. Watch cleaner water drip out at the bottom!' }],
  why: 'Each layer catches dirt of a different size. Stones stop leaves and big bits, sand stops tiny grains, cotton catches the smallest bits, and charcoal grabs smells and colours. Real water treatment plants use the same idea before adding medicine to kill germs.',
  unique: ['Test the layers in a different order. Does the water come out cleaner or dirtier?', 'Keep two glasses side by side, "before" and "after", to show the difference.', 'Add labels with the size of each layer: big, medium, small, tiny.'],
  show: '"Clean water is a basic need. My filter has layers that catch dirt from big to tiny. The water is cleaner, but we must still boil or purify it before drinking."',
  parts: [
    bot([-1.2, 0, 0], { s: 0, h: 1, f: 0 }), ...[[.2, .4, '#f8f8f8'], [.9, .4, '#222'], [.2, -.5, '#e8d6a0'], [.9, -.5, '#c8a870'], [1.6, 0, '#9a9a9a']].map(([x, z, c]) => ({ k: 'cyl', a: [.28, .3, .2], p: [x, .1, z], c, s: 0, h: 1, f: 0 })), { k: 'cyl', a: [.25, .2, .6], p: [1.8, .3, .9], c: '#8a6a40', o: .8, s: 0, h: 1, f: 0 },
    lab('cotton', [.2, .5, .4], 0), lab('charcoal', [.9, .5, .4], 0), lab('fine sand', [.2, .5, -.5], 0), lab('coarse sand', [.9, .5, -.5], 0), lab('stones', [1.6, .5, 0], 0), lab('muddy water', [1.8, 1, .9], 0),
    bot([0, 0, 0], { s: 1, h: 2 }), cutRing(1.65, .47, 1),
    bot([0, 0, 0], { a: [3, .45, 0, .55], cap: false, s: 2 }), bot([0, 3.6, 0], { a: [3, .45, .55, 1], cap: false, r: [180, 0, 0], s: 2, f: [0, 1.5, 0] }),
    { k: 'cyl', a: [.19, .14, .22], p: [0, .85, 0], c: '#fafafa', s: 3 }, lab('cotton', [1.1, .85, 0], 3, { h: 99, size: .24 }),
    { k: 'cyl', a: [.31, .19, .26], p: [0, 1.09, 0], c: '#262626', s: 4 }, lab('charcoal', [1.2, 1.09, 0], 4, { h: 99, size: .24 }),
    { k: 'cyl', a: [.39, .31, .24], p: [0, 1.34, 0], c: '#ecdcaa', s: 5 }, { k: 'cyl', a: [.42, .39, .2], p: [0, 1.56, 0], c: '#c8a870', s: 5, f: [0, 2, 0] }, lab('fine sand', [1.25, 1.34, 0], 5, { h: 99, size: .24 }), lab('coarse sand', [1.3, 1.58, 0], 5, { h: 99, size: .24 }),
    { k: 'cyl', a: [.43, .42, .22], p: [0, 1.77, 0], c: '#8f8f8f', s: 6 }, ...[[.15, .1], [-.2, .05], [.05, -.25], [-.1, .25], [.25, -.15]].map(([x, z]) => sph(.08, [x, 1.9, z], '#a8a8a8', { s: 6 })), lab('stones', [1.25, 1.84, 0], 6, { h: 99, size: .24 }),
    { k: 'cyl', a: [.42, .42, .5], p: [0, .26, 0], c: '#bfe6ff', o: .6, s: 7, f: 0, an: { t: 'grow', ax: 'y', h: .5, dur: 5 } },
    { k: 'sph', a: [.01], p: [0, 2.9, 0], s: 7, f: 0, an: { t: 'drops', to: [0, 1.95, 0], spread: [.4, 0, .4], c: '#8a6a40', every: .08, dur: .5 } },
    { k: 'sph', a: [.01], p: [0, .6, 0], s: 7, f: 0, an: { t: 'drops', to: [0, .3, 0], c: '#bfe6ff', every: .25, dur: .4 } }],
  view: [30, 15] });

// 10 --------------------------------------------------------------
add({ id: 'solar-oven', title: 'Pizza Box Solar Oven', emoji: '☀️', cat: 'science', lvl: 3, time: '45 min', blurb: 'Cook with sunshine! Melt chocolate with an old pizza box.',
  need: [['📦', 'An old pizza box'], ['🪩', 'Aluminium foil'], ['⬛', 'Black paper'], ['🎞️', 'Plastic wrap or a clear plastic sheet'], ['🥢', 'A stick or straw'], ['🍫', 'A biscuit and a piece of chocolate']],
  safety: 'An adult cuts the flap. Never look straight at the Sun. The oven gets hot, so use a cloth to take food out.',
  steps: [
    { t: 'Collect a pizza box, foil, black paper, plastic wrap, a stick and a snack.' },
    { t: 'Close the pizza box.' },
    { t: 'Ask an adult to cut 3 sides of a square in the lid, to make a flap.', adult: true },
    { t: 'Cover the inside of the flap with foil, shiny side out.' },
    { t: 'Put black paper on the bottom of the box.' },
    { t: 'Tape plastic wrap over the hole to make a window. Put a biscuit with chocolate inside.' },
    { t: 'Prop the flap up with a stick and face it to the Sun. The foil bounces sunlight inside, and the chocolate melts!' }],
  why: 'Shiny foil reflects sunlight into the box. Black paper absorbs light and turns it into heat. The plastic window lets light in but keeps the warm air trapped inside, like a car parked in the sun.',
  unique: ['Put a thermometer inside and check the temperature every 10 minutes.', 'Try white paper instead of black paper. Which gets hotter?', 'Line the sides with old newspaper to keep the heat in better.'],
  show: '"My oven cooks using only sunlight: no gas, no electricity, no smoke. Solar cookers are used in sunny places to save fuel and keep the air clean."',
  parts: [
    box(2.2, .4, 2.2, [0, .2, 0], CB, { s: 0 }), { k: 'box', a: [2.2, .04, 2.2], p: [0, .42, 0], c: '#d8b48a', s: 0, h: 3, f: 0 },
    cyl(.15, 1.2, [-1.8, .15, 1], '#dfe3ea', { r: [0, 0, 90], metal: .7, s: 0, h: 1, f: 0 }), box(.8, .02, .6, [1.9, .02, -.6], '#111', { s: 0, h: 1, f: 0 }), box(.08, .02, 1.4, [2.1, .03, .7], '#e9d9b0', { s: 0, h: 1, f: 0 }),
    lab('pizza box', [0, .8, 0], 0), lab('foil', [-1.8, .5, 1], 0), lab('black paper', [1.9, .3, -.6], 0),
    ...[[0, .45, -.9, 1.8, .03], [0, .45, .9, 1.8, .03], [.9, .45, 0, .03, 1.8]].map(([x, y, z, w, d]) => box(w, .02, d, [x, y, z], '#ff3b5c', { s: 2, h: 3, f: 0, an: { t: 'pulse', c: '#ff3b5c' } })),
    box(.2, .04, 2.2, [-1, .42, 0], '#d8b48a', { s: 3, f: 0 }), box(.2, .04, 2.2, [1, .42, 0], '#d8b48a', { s: 3, f: 0 }), box(1.8, .04, .2, [0, .42, 1], '#d8b48a', { s: 3, f: 0 }),
    { k: 'box', a: [1.8, .03, 1.8], p: [0, 0, .9], c: '#d8b48a', s: 3, g: 'flap', f: 0 }, { k: 'box', a: [1.7, .01, 1.7], p: [0, .025, .9], c: '#e8ecf2', metal: .9, rough: .15, s: 3, g: 'flap', f: 0 },
    box(1.6, .01, 1.6, [0, .405, .1], '#111111', { s: 4, f: [0, 1, 0] }),
    { k: 'box', a: [1.8, .005, 1.8], p: [0, .44, .1], c: '#cdefff', o: .35, s: 5, f: [0, 1, 0] }, box(.5, .06, .5, [0, .44, .1], '#e0b070', { s: 5 }), box(.3, .05, .3, [0, .49, .1], '#5a2a14', { s: 5, an: { t: 'grow', ax: 'y', at: 6, dur: 3, h: 0 } }),
    cyl(.025, 1.5, [.8, 1.0, -1], '#a0703a', { r: [-30, 0, 0], s: 6 }),
    sph(.45, [0, 4.2, 4], '#ffd23b', { glow: '#ffb703', s: 6, f: 0, nofit: true }),
    { k: 'sph', a: [.01], p: [0, 3.9, 3.7], s: 6, f: 0, an: { t: 'drops', path: [[0, 1.5, -1.3], [0, .5, .1]], spread: [1, .3, .3], c: '#fff3a0', every: .1, dur: 1.2, size: .05 } }],
  groups: { flap: { p: [0, .44, -.95], r: [-112, 0, 0] } },
  view: [20, 30] });

// 11 --------------------------------------------------------------
add({ id: 'cup-telephone', title: 'Paper Cup Telephone', emoji: '📞', cat: 'science', lvl: 1, time: '10 min', blurb: 'Talk to a friend through a string!',
  need: [['🥤', '2 paper cups'], ['🧵', 'A long string (3 to 5 metres)'], ['📎', '2 paper clips or matchsticks'], ['✏️', 'A pencil']],
  safety: 'An adult pokes the holes.',
  steps: [
    { t: 'Collect two paper cups, a long string, two paper clips and a pencil.' },
    { t: 'Ask an adult to poke a small hole in the bottom of each cup with the pencil.', adult: true },
    { t: 'Push the string through the holes. Tie each end to a paper clip inside the cup, so it cannot slip out.' },
    { t: 'Walk apart from your friend until the string is tight and straight.' },
    { t: 'Talk into your cup while your friend holds the other cup to their ear. Can they hear you?' }],
  why: 'Sound is a vibration. Your voice shakes the bottom of the cup, the shaking travels along the tight string, and the other cup turns it back into sound. A loose string cannot carry the shake, so keep it tight!',
  unique: ['Try different strings: wool, fishing line, thread. Which one works best?', 'Make a party line with 3 or 4 cups tied to the same middle string.', 'Decorate the cups as phones, with buttons and names.'],
  show: '"Sound travels as vibrations. My string telephone carries my voice from one cup to the other without any electricity."',
  parts: [
    { k: 'cyl', a: [.35, .25, .7], p: [-.6, .35, .4], c: '#ff6a8a', open: true, ds: true, s: 0, h: 4 }, { k: 'cyl', a: [.35, .25, .7], p: [.6, .35, .4], c: '#3a8bff', open: true, ds: true, s: 0, h: 4 },
    { k: 'disc', a: [.25], p: [-.6, .005, .4], r: [-90, 0, 0], c: '#d0506a', s: 0, h: 4, f: 0 }, { k: 'disc', a: [.25], p: [.6, .005, .4], r: [-90, 0, 0], c: '#2a6ad0', s: 0, h: 4, f: 0 },
    { k: 'torus', a: [.3, .03], p: [0, .03, -.7], r: [90, 0, 0], c: '#e9d9b0', s: 0, h: 3, f: 0 }, cyl(.03, 1, [1.6, .03, -.3], '#ffcf3f', { r: [0, 0, 90], s: 0, h: 1, f: 0 }),
    lab('2 paper cups', [0, 1, .4], 0), lab('string', [0, .4, -.7], 0), lab('pencil', [1.6, .3, -.3], 0),
    hole([-.6, .02, .4], 2), hole([.6, .02, .4], 2),
    tube([[-.6, .02, .4], [-.3, .01, -.2], [.3, .01, -.4], [.6, .02, .4]], '#e9d9b0', { s: 3, h: 4, w: .02 }),
    { k: 'cyl', a: [.35, .25, .7], p: [-2.4, 1.2, 0], r: [0, 0, -90], c: '#ff6a8a', open: true, ds: true, s: 4, f: [1.6, -.8, 0] }, { k: 'cyl', a: [.35, .25, .7], p: [2.4, 1.2, 0], r: [0, 0, 90], c: '#3a8bff', open: true, ds: true, s: 4, f: [-1.6, -.8, 0] },
    { k: 'disc', a: [.25], p: [-2.05, 1.2, 0], r: [0, 90, 0], c: '#d0506a', s: 4, f: 0, ds: true }, { k: 'disc', a: [.25], p: [2.05, 1.2, 0], r: [0, -90, 0], c: '#2a6ad0', s: 4, f: 0, ds: true },
    tube([[-2.05, 1.2, 0], [2.05, 1.2, 0]], '#e9d9b0', { s: 4, w: .02 }),
    ...[0, 1, 2].map(i => ({ k: 'torus', a: [.08, .015], p: [-2, 1.2, 0], r: [0, 90, 0], c: '#ffd23b', glow: '#ffd23b', s: 5, f: 0, an: { t: 'move', d: [4, 0, 0], per: 1.5 + i * .01, at: 5 } })),
    lab('Hello!', [-2.6, 1.9, 0], 5, { h: 99 }), lab('I hear you!', [2.6, 1.9, 0], 5, { h: 99 })],
  view: [10, 15], zoom: .85 });

// 12 --------------------------------------------------------------
add({ id: 'box-guitar', title: 'Shoe Box Guitar', emoji: '🎸', cat: 'science', lvl: 2, time: '25 min', blurb: 'Make music with a box and rubber bands.',
  need: [['📦', 'A tissue box or a shoe box'], ['🪢', '4 rubber bands, thick and thin'], ['✏️', '2 pencils'], ['🧻', 'A kitchen-roll tube']],
  safety: 'An adult cuts the hole. Keep rubber bands away from your eyes.',
  steps: [
    { t: 'Collect a box, 4 rubber bands, 2 pencils and a kitchen-roll tube.' },
    { t: 'Ask an adult to cut a round hole in the lid. A tissue box already has one!', adult: true },
    { t: 'Stretch 4 rubber bands around the box, over the hole.' },
    { t: 'Slide two pencils under the bands, one on each side of the hole.' },
    { t: 'Stick the kitchen-roll tube on one end as the guitar neck.' },
    { t: 'Pluck the bands! Thick bands make low sounds, thin tight bands make high sounds.' }],
  why: 'Plucking makes a rubber band vibrate, which means it shakes very fast. The box and the hole make the sound louder. Thin, tight bands vibrate faster and make higher notes, and thick, loose bands make lower notes.',
  unique: ['Use bands of 4 different thicknesses and play "Sa Re Ga Ma".', 'Make a drum from a tin and a balloon, and start a waste-material band!', 'Paint the box with your favourite colours and give your guitar a name.'],
  show: '"Sound is made by vibrations. When I pluck a rubber band it shakes, and the box makes the sound louder. Thin bands make high sounds and thick bands make low sounds."',
  parts: [
    box(2.4, .6, 1.4, [0, .3, 0], '#4fb3ff', { s: 0 }), lab('box', [0, 1, 0], 0),
    ...[0, 1, 2, 3].map(i => ({ k: 'torus', a: [.18, .02 + i * .006], p: [1.9 + i * .1, .03, -.8 + i * .2], r: [90, 0, 0], c: ['#ff5a3c', '#ffd23b', '#2fc76a', '#c45cff'][i], s: 0, h: 1, f: 0 })), lab('rubber bands', [2.1, .4, -.4], 0),
    cyl(.05, 1.6, [-1.9, .05, .6], '#ffcf3f', { r: [90, 0, 0], s: 0, h: 1, f: 0 }), cyl(.12, 1.8, [-1.9, .12, -.8], '#c8a070', { r: [0, 0, 90], s: 0, h: 1, f: 0 }),
    { k: 'disc', a: [.35], p: [-.1, .605, 0], r: [-90, 0, 0], c: '#1d2a40', s: 1, f: 0 }, { k: 'ring', a: [.35, .42], p: [-.1, .606, 0], r: [-90, 0, 0], c: '#ffffff', s: 1, f: 0, an: { t: 'pulse', c: '#ff3b5c', at: 1 } },
    ...[-.45, -.15, .15, .45].map((z, i) => ({ k: 'box', a: [2.42, .02 + (3 - i) * .008, .03 + (3 - i) * .01], p: [0, .7, z], c: ['#ff5a3c', '#ffd23b', '#2fc76a', '#c45cff'][i], s: 2, f: [0, 1, 0], an: { t: 'wobble', at: 5, amp: .3 + i * .1 } })),
    cyl(.05, 1.4, [-.85, .66, 0], '#ffcf3f', { r: [90, 0, 0], s: 3, f: [0, 0, 2] }), cyl(.05, 1.4, [.75, .66, 0], '#ffcf3f', { r: [90, 0, 0], s: 3, f: [0, 0, -2] }),
    cyl(.14, 2.2, [2.3, .45, 0], '#c8a070', { r: [0, 0, 90], s: 4, f: [1.5, 0, 0] }), box(.25, .3, .5, [3.4, .5, 0], '#a8805a', { s: 4, f: [1.5, 0, 0] }),
    ...['♪', '♫', '♪'].map((n, i) => ({ k: 'label', text: n, bg: '#fff3b0', p: [-.2 + i * .4, 1.2, 0], s: 5, f: 0, size: .4, an: { t: 'bob', amp: .2, v: 1 + i * .3 } }))],
  view: [25, 40] });

// 13 --------------------------------------------------------------
add({ id: 'straw-rocket', title: 'Straw Rocket', emoji: '🚀', cat: 'science', lvl: 1, time: '15 min', blurb: 'Blow into a straw and launch a paper rocket!',
  need: [['📄', 'A strip of paper (old notebook page)'], ['✏️', 'A pencil'], ['🥤', 'A drinking straw'], ['🩹', 'Tape'], ['🖍️', 'Crayons']],
  safety: 'Never aim the rocket at a face or at animals.',
  steps: [
    { t: 'Collect a strip of paper, a pencil, a straw and tape.' },
    { t: 'Wrap the paper strip around the pencil and tape it into a tube.' },
    { t: 'Slide the pencil out. Twist and tape the top shut to make a pointy nose.' },
    { t: 'Cut 3 small triangle fins and tape them at the bottom.' },
    { t: 'Decorate your rocket and slide it onto the straw.' },
    { t: 'Blow hard into the straw. Whoosh! Try short and long breaths. Which goes higher?' }],
  why: 'When you blow, the air rushes up the straw and pushes on the closed nose. The rocket has to move out of the way, so it shoots up! Real rockets are pushed by hot gas in the same way.',
  unique: ['Make rockets of different lengths and measure which flies the furthest.', 'Draw the Indian flag and name it after a real mission like Chandrayaan.', 'Make a target from a cardboard box and play a landing game.'],
  show: '"My rocket flies because the air I blow pushes it. More push makes it go higher. This is how real rockets lift off: hot gas pushes them up."',
  parts: [
    box(2, .01, .5, [0, .01, .8], '#ffffff', { s: 0, h: 1, f: 0 }), cyl(.04, 1.6, [0, .04, 0], '#ffcf3f', { r: [0, 0, 90], s: 0, h: 1, f: 0 }), cyl(.035, 2, [0, .04, -.6], '#ff8fb8', { r: [0, 0, 90], s: 0, h: 1, f: 0 }),
    lab('paper strip', [0, .3, .8], 0), lab('pencil', [0, .3, 0], 0), lab('straw', [0, .3, -.6], 0),
    cyl(.05, 2, [0, 1, 0], '#ffcf3f', { s: 1, h: 2 }), { k: 'cone', a: [.05, .15], p: [0, 2.07, 0], c: '#f2c0a0', s: 1, h: 2 },
    { k: 'cyl', a: [.09, .09, 1.1], p: [0, 1.4, 0], c: '#ffffff', s: 1, g: 'rocket' },
    { k: 'cone', a: [.09, .3], p: [0, 2.1, 0], c: '#ff5a3c', s: 2, g: 'rocket' },
    ...[0, 120, 240].map(a => ({ k: 'prism', a: [.3, .3, .02], p: [Math.sin(a * Math.PI / 180) * .1, .85, Math.cos(a * Math.PI / 180) * .1], r: [0, a + 90, 0], c: '#3a8bff', s: 3, g: 'rocket' })),
    { k: 'star', a: [.06], p: [0, 1.55, .095], c: '#ffcf3f', s: 4, g: 'rocket', f: 0 }, { k: 'box', a: [.19, .04, .19], p: [0, 1.25, 0], c: '#2fc76a', s: 4, g: 'rocket', f: 0 },
    cyl(.05, 2.2, [0, .6, 0], '#ff8fb8', { s: 4, f: [0, -1.5, 0] }),
    { k: 'sph', a: [.01], p: [0, -.3, 0], s: 5, f: 0, an: { t: 'drops', to: [0, 1, 0], c: '#ffffff', every: .08, dur: .3 } }],
  groups: { rocket: { an: { t: 'fly', h: 1.6, per: 2.4, at: 5 } } },
  view: [30, 12], zoom: 1.5 });

// 14 --------------------------------------------------------------
add({ id: 'pinwheel-windmill', title: 'Pinwheel Windmill', emoji: '🌬️', cat: 'green', lvl: 2, time: '20 min', blurb: 'Catch the wind like the giant wind turbines that make electricity.',
  need: [['📄', 'A square of paper (old calendar page)'], ['📌', 'A pin and a small bead'], ['🥤', 'A straw'], ['🥛', 'A paper cup'], ['🟤', 'A lump of clay']],
  safety: 'An adult handles the pin.',
  steps: [
    { t: 'Collect a square of paper, a pin, a straw, a paper cup and some clay.' },
    { t: 'Draw lines from each corner towards the middle.' },
    { t: 'Cut along the lines, but stop before you reach the middle.' },
    { t: 'Fold every other corner into the middle and hold them together.' },
    { t: 'Ask an adult to push the pin through the middle, through a bead, and into the straw.', adult: true },
    { t: 'Stand the straw in an upside-down paper cup, held with clay.' },
    { t: 'Blow on it or put it near a window. The wind turns your windmill!' }],
  why: 'Moving air, called wind, pushes on the angled blades and makes them turn. Big wind turbines work the same way and turn a generator to make electricity without smoke. India has thousands of them!',
  unique: ['Tie a thread with a paper clip to the straw and see if your windmill can lift it. That is wind energy doing work!', 'Make pinwheels of different sizes and see which spins fastest.', 'Use a colourful magazine page or paint each blade a different colour.'],
  show: '"Wind is clean energy that never runs out. My windmill shows how wind can turn blades. Big wind turbines use this to make electricity without pollution."',
  parts: [
    { k: 'box', a: [1.6, .01, 1.6], p: [0, .01, 0], c: '#ffe8a0', s: 0, h: 3, f: 0 }, lab('square paper', [0, .4, .9], 0), cyl(.04, 2, [1.6, .04, -.5], '#2fc76a', { r: [0, 0, 90], s: 0, h: 1, f: 0 }), { k: 'cyl', a: [.35, .25, .6], p: [1.6, .3, .7], c: '#ffffff', open: true, ds: true, s: 0, h: 1, f: 0 },
    tube([[-.8, .03, -.8], [.8, .03, .8]], '#3a3a3a', { s: 1, h: 3, w: .012 }), tube([[-.8, .03, .8], [.8, .03, -.8]], '#3a3a3a', { s: 1, h: 3, w: .012 }),
    ...[[-.8, -.8], [.8, .8], [-.8, .8], [.8, -.8]].map(([x, z]) => tube([[x, .035, z], [x * .2, .035, z * .2]], '#ff3b5c', { s: 2, h: 3, w: .02 })),
    ...[0, 90, 180, 270].map((a, i) => ({ k: 'leaf', a: [.55, .8], p: [0, 0, 0], r: [0, 25, a], c: ['#ff5a3c', '#ffd23b', '#3a8bff', '#2fc76a'][i], s: 3, g: 'wheel' })), sph(.06, [0, 0, .06], '#ffffff', { s: 4, g: 'wheel' }),
    cyl(.04, 2.3, [0, 1.4, -.05], '#2fc76a', { s: 4, f: [0, -1.5, 0] }), { k: 'cyl', a: [.25, .35, .6], p: [0, .3, -.05], c: '#ffffff', open: true, ds: true, s: 5 }, sph(.15, [0, .62, -.05], '#a0603a', { s: 5 }),
    { k: 'sph', a: [.01], p: [-.8, 2.4, 2.5], s: 6, f: 0, an: { t: 'drops', to: [0, 2.4, .1], spread: [.8, .8, 0], c: '#ffffff', every: .07, dur: .7, size: .03 } }],
  groups: { wheel: { p: [0, 2.45, .05], an: { t: 'spin', ax: 'z', v: 2.5, at: 6 } } },
  view: [20, 15] });

// 15 --------------------------------------------------------------
const wheel = (x, z, s) => [cyl(.3, .12, [x, .3, z], '#ff5a3c', { r: [90, 0, 0], s, g: 'car' }), box(.5, .13, .08, [x, .3, z], '#ffffff', { r: [90, 0, 0], s, g: 'car', f: 0, an: { t: 'spin', ax: 'y', v: -4, at: 6 } })];
add({ id: 'balloon-car', title: 'Balloon-Powered Car', emoji: '🏎️', cat: 'tech', lvl: 2, time: '35 min', blurb: 'A cardboard car that zooms using balloon power.',
  need: [['📦', 'A piece of cardboard'], ['🔴', '4 bottle caps (wheels)'], ['🥤', '3 straws'], ['🍢', '2 wooden skewers'], ['🎈', 'A balloon'], ['🩹', 'Tape']],
  safety: 'An adult makes holes in the caps and cuts the skewer points off.',
  steps: [
    { t: 'Collect cardboard, 4 bottle caps, straws, 2 skewers, a balloon and tape.' },
    { t: 'Cut a rectangle of cardboard for the car body.' },
    { t: 'Tape two straws across the bottom, one at the front and one at the back.' },
    { t: 'Push a skewer through each straw. Ask an adult to make a hole in each cap and push the caps on as wheels.', adult: true },
    { t: 'Tape a balloon to one end of a straw. Tape the straw on top so it points out at the back.' },
    { t: 'Check that the wheels turn freely. Decorate your car!' },
    { t: 'Blow up the balloon through the straw, pinch it, put the car down and let go. Zoom!' }],
  why: 'Air rushes out of the balloon backwards and pushes the car forwards. Scientists call this Newton\'s third law: every push has an equal push in the opposite direction. Rockets and jet planes work the same way.',
  unique: ['Race with friends: whose car goes the furthest? Measure with a tape.', 'Try bigger wheels made from CD discs. Faster or slower?', 'Turn it into a bus, a fire engine or an auto-rickshaw with a paper body.'],
  show: '"My car runs on air, not petrol. The air pushes backwards out of the balloon, and the car moves forwards. This is Newton\'s third law."',
  parts: [
    box(1.6, .04, 1, [-1.5, .02, 0], CB, { s: 0, h: 1, f: 0 }), ...[[.4, .6], [.8, .6], [.4, 1], [.8, 1]].map(([x, z]) => cyl(.2, .12, [x, .06, z], '#ff5a3c', { s: 0, h: 1, f: 0 })), cyl(.03, 1.5, [.6, .03, -.3], '#ff8fb8', { r: [0, 0, 90], s: 0, h: 1, f: 0 }), cyl(.015, 1.6, [.6, .03, -.6], '#d8b080', { r: [0, 0, 90], s: 0, h: 1, f: 0 }), sph(.2, [1.8, .2, -.2], '#e03a5a', { s: 0, h: 1, f: 0 }),
    lab('cardboard', [-1.5, .4, 0], 0), lab('bottle caps', [.6, .4, .8], 0), lab('straws + skewers', [.6, .3, -.45], 0), lab('balloon', [1.8, .6, -.2], 0),
    box(2, .06, 1, [0, .44, 0], CB, { s: 1, g: 'car' }),
    cyl(.05, 1, [.7, .36, 0], '#ff8fb8', { r: [90, 0, 0], s: 2, g: 'car' }), cyl(.05, 1, [-.7, .36, 0], '#ff8fb8', { r: [90, 0, 0], s: 2, g: 'car' }),
    cyl(.02, 1.4, [.7, .3, 0], '#d8b080', { r: [90, 0, 0], s: 3, g: 'car' }), cyl(.02, 1.4, [-.7, .3, 0], '#d8b080', { r: [90, 0, 0], s: 3, g: 'car' }),
    ...wheel(.7, .62, 3), ...wheel(.7, -.62, 3), ...wheel(-.7, .62, 3), ...wheel(-.7, -.62, 3),
    cyl(.04, 1.2, [-.7, .52, 0], '#ff8fb8', { r: [0, 0, 90], s: 4, g: 'car' }), sph(.18, [-.05, .55, 0], '#e03a5a', { s: 4, h: 6, g: 'car' }),
    { k: 'star', a: [.15], p: [.5, .48, 0], r: [-90, 0, 0], c: '#ffd23b', s: 5, g: 'car', f: 0 }, box(1.9, .005, .12, [0, .475, .3], '#ffffff', { s: 5, g: 'car', f: 0 }), box(1.9, .005, .12, [0, .475, -.3], '#ffffff', { s: 5, g: 'car', f: 0 }),
    { k: 'sph', a: [.45], sc: [1.2, 1, 1], p: [.25, .95, 0], c: '#e03a5a', s: 6, g: 'car', f: 0, an: { t: 'move', d: [0, 0, 0], shrink: .55, per: 2.5 } },
    { k: 'sph', a: [.01], p: [-1.3, .52, 0], s: 6, g: 'car', f: 0, an: { t: 'drops', path: [[-.8, 0, 0]], rel: true, c: '#ffffff', every: .06, dur: .4, size: .035 } }],
  groups: { car: { p: [-1, 0, 0], an: { t: 'move', d: [2.2, 0, 0], per: 2.5, at: 6 } } },
  view: [35, 25], zoom: 1.35 });
})();
