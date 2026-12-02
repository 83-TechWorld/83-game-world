/* Maker Lab projects, part 3 (see projects.js for the part format). */
(function () {
const { LV, bot, cyl, box, sph, lab, tube, hole } = window.MAKER_HELP;
const PROJ = window.MAKER_PROJECTS;
const add = p => { p.cls = LV[p.lvl]; p.lvl = String(p.lvl); PROJ.push(p); };
const CB = '#c8a27a';

// 16 --------------------------------------------------------------
add({ id: 'cd-hovercraft', title: 'CD Hovercraft', emoji: '💿', cat: 'tech', lvl: 2, time: '15 min', blurb: 'An old CD that floats and glides on a cushion of air.',
  need: [['💿', 'An old CD you do not need'], ['🧢', 'A push-pull sports bottle cap'], ['🎈', 'A balloon'], ['🧴', 'Strong glue or a glue gun']],
  safety: 'An adult uses the glue gun.',
  steps: [
    { t: 'Collect an old CD, a sports bottle cap, a balloon and glue.' },
    { t: 'Glue the sports cap over the hole in the middle of the CD. Let it dry, so no air can leak.', adult: true },
    { t: 'Close the cap. Blow up the balloon, twist its neck and stretch it over the cap.' },
    { t: 'Put it on a smooth table and pull the cap open. It floats on air and glides!' }],
  why: 'Air from the balloon escapes under the CD and makes a thin cushion of air. With almost no rubbing, called friction, against the table, the hovercraft slides very easily. Real hovercraft carry people over water and mud this way.',
  unique: ['Race two hovercraft: one big balloon and one small. Which glides longer?', 'Decorate the CD as a flying saucer with a paper alien on top.', 'Try it on different floors: table, tiles and carpet. Where does it work best?'],
  show: '"My hovercraft floats on a cushion of air, so there is almost no friction. That is why it glides so easily, just like real hovercraft that cross water and mud."',
  parts: [
    { k: 'cyl', a: [.9, .9, .03], p: [-1, .015, 0], c: '#dfe6ee', metal: .6, rough: .2, s: 0, h: 1, f: 0 }, cyl(.18, .35, [.6, .18, .5], '#2f80ed', { s: 0, h: 1, f: 0 }), sph(.2, [.8, .2, -.6], '#ff8c1a', { s: 0, h: 1, f: 0 }),
    lab('old CD', [-1, .4, 0], 0), lab('sports cap', [.6, .6, .5], 0), lab('balloon', [.8, .6, -.6], 0),
    { k: 'cyl', a: [.9, .9, .03], p: [0, .06, 0], c: '#dfe6ee', metal: .6, rough: .2, s: 1, g: 'hc' }, { k: 'ring', a: [.08, .25], p: [0, .08, 0], r: [-90, 0, 0], c: '#b8c4d8', s: 1, g: 'hc', f: 0 },
    { k: 'cyl', a: [.2, .22, .2], p: [0, .18, 0], c: '#2f80ed', s: 2, g: 'hc' }, cyl(.09, .18, [0, .37, 0], '#ffffff', { s: 2, g: 'hc' }),
    { k: 'sph', a: [.6], sc: [1, .9, 1], p: [0, .95, 0], c: '#ff8c1a', s: 3, g: 'hc', an: { t: 'move', d: [0, 0, 0], shrink: .5, per: 3, at: 4 } }, { k: 'cone', a: [.12, .25], p: [0, .45, 0], r: [180, 0, 0], c: '#ff8c1a', s: 3, g: 'hc' },
    { k: 'sph', a: [.01], p: [0, .02, 0], s: 4, g: 'hc', f: 0, an: { t: 'drops', path: [[1, -.02, 0]], rel: true, spread: [0, 0, 0], c: '#ffffff', every: .03, dur: .35, size: .03, ring: 1 } }],
  groups: { hc: { an: { t: 'slide', d: [2, .05, .6], per: 3, at: 4 } } },
  view: [30, 28] });

// 17 --------------------------------------------------------------
add({ id: 'hydraulic-lift', title: 'Syringe Hydraulic Lift', emoji: '🏗️', cat: 'tech', lvl: 3, time: '45 min', blurb: 'Lift a toy with water power, like a JCB or a car lift.',
  need: [['💉', '2 plastic syringes with NO needles'], ['🧪', 'A thin plastic pipe (drip or aquarium pipe)'], ['💧', 'Water with a drop of food colour'], ['📦', 'Cardboard'], ['🍦', '4 ice-cream sticks'], ['🧸', 'A small toy']],
  safety: 'Use syringes with NO needles. An adult helps to join the pipe.',
  steps: [
    { t: 'Collect 2 syringes (no needles), a thin pipe, coloured water, cardboard, ice-cream sticks and a toy.' },
    { t: 'Cut a strong piece of cardboard as the base.' },
    { t: 'Fill one syringe with coloured water. Join the two syringes with the pipe.', adult: true, tip: 'Push out all the air bubbles. Air squashes, but water does not!' },
    { t: 'Stand one syringe up on the base and hold it with ice-cream sticks.' },
    { t: 'Glue a small cardboard platform on top of its plunger.' },
    { t: 'Put a toy on the platform.' },
    { t: 'Push the other syringe. The water pushes the platform up! Pull it back to bring it down.' }],
  why: 'Water cannot be squashed into a smaller space. When you push one plunger, the water has to go somewhere, so it pushes the other plunger up. JCBs, car lifts, dentist chairs and car brakes all use this idea, called hydraulics.',
  unique: ['Turn it into a JCB arm with a cardboard bucket that tips up and down.', 'Try it with air instead of water. What feels different?', 'Use a bigger syringe to push a smaller one. Does the platform move further?'],
  show: '"My lift uses water to push. Water cannot be squashed, so when I push here, the platform goes up there. Big machines like JCBs use hydraulics to lift heavy things."',
  parts: [
    ...[[-1.6, .1, 0], [-1.6, .1, .5]].map(p => cyl(.1, 1.2, p, '#e8f6ff', { r: [0, 0, 90], o: .6, s: 0, h: 1, f: 0 })), { k: 'torus', a: [.3, .03], p: [.2, .03, .7], r: [90, 0, 0], c: '#9ad8ff', s: 0, h: 1, f: 0 }, { k: 'cyl', a: [.2, .18, .4], p: [.2, .2, -.4], c: '#3a8bff', o: .7, s: 0, h: 1, f: 0 }, box(.7, .25, .5, [1.5, .13, .3], '#ff5a3c', { s: 0, h: 1, f: 0 }),
    lab('2 syringes', [-1.6, .45, .25], 0), lab('pipe', [.2, .4, .7], 0), lab('coloured water', [.2, .7, -.4], 0), lab('toy', [1.5, .6, .3], 0),
    box(3.2, .1, 1.6, [0, .05, 0], CB, { s: 1 }),
    { k: 'cyl', a: [.14, .14, 1.2], p: [-1, .75, 0], c: '#e8f6ff', o: .5, s: 2 }, { k: 'cyl', a: [.13, .13, .9], p: [-1, .6, 0], c: '#3a8bff', o: .75, s: 2, f: 0, g: 'wB' },
    { k: 'cyl', a: [.14, .14, 1.2], p: [1, .75, 0], c: '#e8f6ff', o: .5, s: 2 }, { k: 'cyl', a: [.13, .13, .3], p: [1, .3, 0], c: '#3a8bff', o: .75, s: 2, f: 0 },
    tube([[-1, .15, 0], [-.6, .12, .5], [.6, .12, .5], [1, .15, 0]], '#3a8bff', { s: 2, w: .045 }),
    { k: 'cyl', a: [.11, .11, 1.0], p: [0, 0, 0], c: '#ffffff', s: 2, g: 'pB' }, cyl(.22, .05, [0, .52, 0], '#2f80ed', { s: 2, g: 'pB' }),
    { k: 'cyl', a: [.11, .11, 1.0], p: [0, 0, 0], c: '#ffffff', s: 2, g: 'pA' },
    ...[[.75, -.2], [1.25, -.2], [.75, .2], [1.25, .2]].map(([x, z]) => box(.08, 1.3, .03, [x, .72, z], '#f0d890', { s: 3, f: [0, 2, 0] })),
    box(1, .06, 1, [0, .54, 0], '#a8805a', { s: 4, g: 'pA' }),
    box(.6, .22, .4, [0, .68, 0], '#ff5a3c', { s: 5, g: 'pA' }), ...[[-.2, .15], [.2, .15], [-.2, -.15], [.2, -.15]].map(([x, z]) => cyl(.07, .05, [x, .58, z * 1.6], '#222', { r: [90, 0, 0], s: 5, g: 'pA', f: 0 }))],
  groups: { pA: { p: [1, 1.4, 0], an: { t: 'slide', d: [0, .7, 0], per: 3, at: 6 } }, pB: { p: [-1, 1.9, 0], an: { t: 'slide', d: [0, -.7, 0], per: 3, at: 6 } } },
  view: [25, 18] });

// 18 --------------------------------------------------------------
add({ id: 'circuit-house', title: 'Light-Up Circuit House', emoji: '💡', cat: 'tech', lvl: 3, time: '40 min', blurb: 'Wire a real light into a cardboard house, with a switch!',
  need: [['📦', 'A small cardboard box'], ['🔋', '2 AA batteries in a battery holder'], ['💡', '1 LED bulb'], ['🪩', 'Aluminium foil strips'], ['📎', 'A paper clip and 2 paper fasteners'], ['🩹', 'Tape']],
  safety: 'Use only small AA or AAA batteries. Never use a wall socket, a phone battery or button batteries.',
  steps: [
    { t: 'Collect a small box, 2 AA batteries in a holder, an LED, foil, a paper clip and tape.' },
    { t: 'Make a house from the box. Ask an adult to cut out a window.', adult: true },
    { t: 'Put the battery holder in front of the house.' },
    { t: 'Stick two foil strips from the battery holder up to the window. These are your wires.' },
    { t: 'Push the LED legs through the window so each leg touches one foil strip. The long leg goes to the + side.' },
    { t: 'Cut a gap in one foil strip. Fix a paper clip there with a fastener so it can swing across the gap. That is your switch!' },
    { t: 'Swing the clip across the gap: the light turns on! Swing it away: the light goes off.' }],
  why: 'Electricity flows only when there is a complete loop, called a circuit, from the battery, along the wires, through the bulb and back. The switch opens and closes a gap in the loop. When the gap is closed, the LED lights up.',
  unique: ['Add a second LED for another window. Do both light up?', 'Make a street with houses, and a street lamp using the same circuit.', 'Use a pressure switch under a door mat, so the light turns on when a toy steps on it.'],
  show: '"My house has a real circuit. Electricity flows from the battery through the foil wires to the LED and back. My paper clip switch opens and closes the circuit."',
  parts: [
    box(1, .6, .8, [-1.6, .3, .2], CB, { s: 0, h: 1, f: 0 }), box(.6, .2, .4, [.2, .1, .8], '#333', { s: 0, h: 1, f: 0 }), ...[0, 1].map(i => cyl(.08, .35, [.05 + i * .3, .26, .8], '#ffd23b', { r: [0, 0, 90], s: 0, h: 1, f: 0 })), sph(.1, [1.2, .1, .2], '#ffe9a0', { s: 0, h: 1, f: 0 }), box(1, .01, .3, [.6, .01, -.6], '#e8ecf2', { metal: .8, s: 0, h: 1, f: 0 }),
    lab('box', [-1.6, .9, .2], 0), lab('batteries', [.2, .6, .8], 0), lab('LED', [1.2, .45, .2], 0), lab('foil', [.6, .3, -.6], 0),
    box(1.8, 1.3, 1.2, [0, .65, -.3], '#e8c49a', { s: 1 }), { k: 'prism', a: [2.2, .7, 1.4], p: [0, 1.3, -.3], c: '#3a8bff', s: 1 }, box(.5, .5, .02, [0, .85, .31], '#20243a', { s: 1, f: 0 }), box(.4, .7, .02, [-.55, .35, .31], '#8a5a3a', { s: 1, f: 0 }),
    box(.7, .22, .45, [.2, .11, 1.3], '#333', { s: 2 }), ...[0, 1].map(i => cyl(.09, .5, [.2, .24, 1.2 + i * .2], '#ffd23b', { r: [0, 0, 90], s: 2 })), lab('+', [.6, .5, 1.3], 2, { h: 99, size: .25 }),
    tube([[-.1, .03, 1.1], [-.1, .03, .4], [-.1, .7, .33], [-.05, .8, .33]], '#dfe6ee', { w: .03, s: 3, metal: .8 }), tube([[.5, .03, 1.1], [.5, .03, .4], [.5, .7, .33], [.05, .8, .33]], '#dfe6ee', { w: .03, s: 3 }),
    { k: 'sph', a: [.09], p: [0, .9, .36], c: '#fff3a0', s: 4, an: { t: 'light', per: 2.6, at: 6, c: '#ffd23b' } }, { k: 'sph', a: [.3], p: [0, .9, .4], c: '#fff3a0', o: .25, s: 4, f: 0, an: { t: 'light', per: 2.6, at: 6, c: '#ffe066', glowOnly: 1 } },
    cyl(.04, .03, [.5, .04, .75], '#c8a040', { s: 5, f: 0 }), cyl(.04, .03, [.5, .04, .45], '#c8a040', { s: 5, f: 0 }), box(.12, .02, .3, [.5, .03, .6], '#c8d0d8', { s: 5, f: 0 }),
    { k: 'torus', a: [.06, .015], p: [0, 0, .15], sc: [1, 2.6, 1], r: [90, 0, 0], c: '#c0c8d8', metal: .8, s: 5, g: 'sw' }],
  groups: { sw: { p: [.5, .06, .45], r: [0, 60, 0], an: { t: 'swing', ax: 'y', deg: -60, per: 2.6, at: 6 } } },
  view: [20, 25] });

// 19 --------------------------------------------------------------
add({ id: 'bottle-lighthouse', title: 'Bottle Lighthouse', emoji: '🗼', cat: 'tech', lvl: 2, time: '30 min', blurb: 'A lighthouse with a turning beam that keeps ships safe.',
  need: [['🧴', '1 plastic bottle'], ['🎨', 'White and red paint, or white paper and red tape'], ['🗂️', 'A cardboard ring and a paper cone'], ['🥤', 'A clear plastic cup'], ['🕯️', 'A battery tea-light (not a real candle)']],
  safety: 'Use a battery tea-light only. Never use a real flame inside plastic.',
  steps: [
    { t: 'Collect a bottle, paint, card, a clear plastic cup and a battery tea-light.' },
    { t: 'Paint the bottle white, or wrap white paper around it.' },
    { t: 'Add red stripes with paint or coloured tape.' },
    { t: 'Stick a cardboard ring under the neck as the balcony.' },
    { t: 'Put the battery tea-light on top and cover it with the clear cup.' },
    { t: 'Make a paper cone roof and stick it on the cup.' },
    { t: 'Switch on the light. Lighthouses shine and flash to warn ships about rocks at night!' }],
  why: 'Lighthouses stand on rocky coasts. Their bright light turns round and round, so ships far away can see it and steer away from danger. Each lighthouse flashes in its own pattern, so sailors know which one it is.',
  unique: ['Stand it on a "rock" made of crumpled newspaper painted grey, with a blue paper sea.', 'Make a little paper boat sailing past your lighthouse.', 'Research a real Indian lighthouse, like the one in Mahabalipuram or Kovalam, and paint yours like it.'],
  show: '"India has a long coastline with many lighthouses. Their light warns ships about rocks, so sailors stay safe. My lighthouse is made from a bottle that would have been thrown away."',
  parts: [
    bot([-1.2, 0, 0], { s: 0, h: 1, f: 0 }), { k: 'cyl', a: [.22, .28, .5], p: [.4, .25, .6], c: '#e8f6ff', o: .45, open: true, s: 0, h: 1, f: 0 }, cyl(.13, .1, [1.1, .05, .2], '#fff3c0', { s: 0, h: 1, f: 0 }), ...[['#ffffff', .6], ['#e03a3a', 1.1]].map(([c, x]) => cyl(.18, .25, [x, .12, -.6], c, { s: 0, h: 1, f: 0 })),
    lab('bottle', [-1.2, 3.4, 0], 0), lab('clear cup', [.4, .8, .6], 0), lab('tea-light', [1.1, .4, .2], 0), lab('paint', [.85, .5, -.6], 0),
    ...[[1.6, -1.2, .5], [-1.3, -1, .4], [1.2, 1, .35], [-1.2, 1.1, .45], [0, -1.5, .4], [.4, 1.5, .3]].map(([x, z, r]) => sph(r, [x, r * .5, z], '#8a8f9a', { s: 0, f: 0 })),
    { k: 'disc', a: [3], p: [0, .005, 0], r: [-90, 0, 0], c: '#4fb3ff', s: 0, f: 0 },
    bot([0, 0, 0], { c: '#ffffff', o: .97, cap: false, s: 1 }),
    ...[.35, 1.05, 1.65].map(y => ({ k: 'cyl', a: [.465, .465, .28], p: [0, y, 0], c: '#e03a3a', open: true, ds: true, s: 2, f: 0 })), { k: 'cyl', a: [.33, .34, .18], p: [0, 2.35, 0], c: '#e03a3a', open: true, ds: true, s: 2, f: 0 },
    { k: 'cyl', a: [.48, .48, .05], p: [0, 2.78, 0], c: '#333a48', s: 3 }, ...[0, 60, 120, 180, 240, 300].map(a => cyl(.015, .2, [Math.sin(a * Math.PI / 180) * .45, 2.9, Math.cos(a * Math.PI / 180) * .45], '#333a48', { s: 3, f: 0 })),
    cyl(.13, .1, [0, 3.0, 0], '#fff3c0', { s: 4 }), sph(.07, [0, 3.12, 0], '#ffd23b', { s: 4, f: 0, an: { t: 'pulse', c: '#ffb703', at: 4, s: .2 } }), { k: 'cyl', a: [.22, .3, .55], p: [0, 3.1, 0], c: '#e8f6ff', o: .35, s: 4 },
    { k: 'cone', a: [.34, .4], p: [0, 3.58, 0], c: '#e03a3a', s: 5 }, sph(.05, [0, 3.8, 0], '#ffd23b', { s: 5 }),
    { k: 'cone', a: [.5, 3], p: [1.5, 0, 0], r: [0, 0, 90], c: '#fff3a0', o: .3, glow: '#fff3a0', s: 6, g: 'beam', f: 0 }],
  groups: { beam: { p: [0, 3.12, 0], an: { t: 'spin', ax: 'y', v: .5, at: 6 } } },
  view: [30, 15] });

// 20 --------------------------------------------------------------
add({ id: 'traffic-light', title: 'Road Safety Traffic Light', emoji: '🚦', cat: 'care', lvl: 1, time: '20 min', blurb: 'Learn Stop, Wait and Go with a box traffic light.',
  need: [['📦', 'A tall box (toothpaste or juice box)'], ['⬛', 'Black paper'], ['🔴', '3 bottle caps or paper circles: red, yellow and green'], ['🗂️', 'A little card for the shades'], ['🩹', 'Glue']],
  steps: [
    { t: 'Collect a tall box, black paper, red, yellow and green circles, and glue.' },
    { t: 'Cover the box with black paper.' },
    { t: 'Draw three circles, one under another.' },
    { t: 'Stick on the colours: red at the top, yellow in the middle, green at the bottom.' },
    { t: 'Fold little card shades and stick one above each light.' },
    { t: 'Play the road game! Red means STOP, yellow means WAIT, green means GO.' }],
  why: 'Traffic lights keep everyone safe by letting cars and people take turns. Red is used for stop because it can be seen from far away. Always cross at a zebra crossing when it is safe, and hold an adult\'s hand.',
  unique: ['Make a zebra crossing from black paper and white strips, and act out crossing the road with toys.', 'Add a little "walking man" sign for people, in green and red.', 'Play "Traffic Light Freeze" with friends: run on green, walk on yellow, freeze on red!'],
  show: '"Red means stop, yellow means wait and green means go. Traffic lights keep drivers and walkers safe. We should always cross at a zebra crossing with an adult."',
  parts: [
    box(.7, 1.8, .5, [-1.4, .9, 0], '#f2d0a0', { s: 0, h: 1, f: 0 }), ...[['#e03a3a', 0], ['#ffc21a', .5], ['#2fc76a', 1]].map(([c, x]) => cyl(.2, .1, [x, .05, .6], c, { s: 0, h: 1, f: 0 })), box(.8, .01, .6, [.5, .01, -.4], '#111', { s: 0, h: 1, f: 0 }),
    lab('tall box', [-1.4, 2.1, 0], 0), lab('3 coloured circles', [.5, .4, .6], 0), lab('black paper', [.5, .3, -.4], 0),
    box(.9, 2.2, .6, [0, 1.1, 0], '#f2d0a0', { s: 1, h: 2 }), box(.92, 2.22, .62, [0, 1.11, 0], '#22242e', { s: 2, f: 0 }),
    ...[1.75, 1.1, .45].map(y => ({ k: 'ring', a: [.24, .27], p: [0, y, .315], c: '#ffffff', s: 3, h: 4, f: 0 })),
    ...[['#e03a3a', 1.75, 0], ['#ffc21a', 1.1, 2], ['#2fc76a', .45, 1]].map(([c, y, off]) => ({ k: 'disc', a: [.25], p: [0, y, .32], c, s: 4, f: [0, 0, 1], an: { t: 'blink', per: 3.6, off: [0, 2, 1].indexOf(off) * 1, at: 6, c } })),
    ...[1.75, 1.1, .45].map(y => ({ k: 'cyl', a: [.3, .3, .2], p: [0, y + .2, .42], r: [90, 0, 0], c: '#22242e', open: true, ds: true, sc: [1, 1, .5], s: 5 })),
    ...[-1.2, -.8, -.4, 0, .4, .8, 1.2].map(x => box(.25, .01, 1.4, [x + .2, .01, 1.6], '#ffffff', { s: 6, f: 0 })), box(3, .005, 1.6, [.2, .004, 1.6], '#3a3a44', { s: 6, f: 0 }),
    lab('STOP', [.9, 1.75, .3], 6, { h: 99, bg: '#ffd6d6', size: .24 }), lab('WAIT', [.9, 1.1, .3], 6, { h: 99, bg: '#fff3c0', size: .24 }), lab('GO', [.9, .45, .3], 6, { h: 99, bg: '#d6ffe0', size: .24 })],
  view: [20, 12] });

// 21 --------------------------------------------------------------
const JOBS = [['🪥', '#ff8fa8'], ['🛏️', '#ffd23b'], ['🧸', '#7fd18b'], ['🌱', '#7ac8ff'], ['🍽️', '#c49bff'], ['🐦', '#ffb070']];
add({ id: 'chore-wheel', title: 'My Helper Chore Wheel', emoji: '🎡', cat: 'care', lvl: 1, time: '20 min', blurb: 'Spin the wheel and pick a helping job for the day.',
  need: [['🍽️', 'A paper plate'], ['🖍️', 'Crayons or sketch pens'], ['🗂️', 'A piece of cardboard for the arrow'], ['📌', 'A split pin (paper fastener)']],
  safety: 'An adult pushes the split pin through.',
  steps: [
    { t: 'Collect a paper plate, crayons, a piece of cardboard and a split pin.' },
    { t: 'Hold the paper plate up like a clock.' },
    { t: 'Draw lines to cut it into 6 parts, like a pizza.' },
    { t: 'Colour each part and draw a job: brush teeth, make the bed, tidy toys, water plants, set the table, feed the birds.' },
    { t: 'Cut an arrow from cardboard. Ask an adult to fix it in the middle with the split pin.', adult: true },
    { t: 'Hang it on your wall with a string.' },
    { t: 'Spin the arrow every morning and do that job. Tick it off when it is done!' }],
  why: 'Small jobs help our family and teach us to take care of our home, our things and nature. Turning them into a game makes them fun, and doing one every day builds a good habit.',
  unique: ['Make a second wheel for the weekend with bigger jobs, like helping to cook.', 'Add a star sticker chart next to it, with one star for every job done.', 'Make one for your class: "clean the board", "water the plants", "line leader".'],
  show: '"Taking care of our home is everyone\'s job. My wheel makes helping fun. I spin it every morning, and I have learnt to do many jobs by myself."',
  parts: [
    cyl(1.1, .06, [-.4, .03, 0], '#ffffff', { s: 0, h: 1, f: 0 }), box(.6, .02, .25, [1.4, .01, .6], '#a8805a', { s: 0, h: 1, f: 0 }), cyl(.04, .3, [1.4, .15, -.5], '#d0a030', { s: 0, h: 1, f: 0 }), ...[0, 1, 2].map(i => cyl(.04, .9, [1.2 + i * .12, .04, -.1], ['#ff5a3c', '#3a8bff', '#2fc76a'][i], { r: [90, 0, 0], s: 0, h: 1, f: 0 })),
    lab('paper plate', [-.4, .4, 0], 0), lab('cardboard', [1.4, .3, .6], 0), lab('split pin', [1.4, .6, -.5], 0),
    { k: 'cyl', a: [1.3, 1.3, .06], p: [0, 1.5, 0], r: [90, 0, 0], c: '#ffffff', s: 1 }, { k: 'torus', a: [1.3, .06], p: [0, 1.5, .02], c: '#f0f0f0', s: 1, f: 0 },
    ...[0, 1, 2].map(i => box(2.4, .02, .01, [0, 1.5, .04], '#555', { r: [0, 0, i * 60], s: 2, f: 0 })),
    ...JOBS.map(([e, c], i) => ({ k: 'wedge', a: [1.2, i * 60, 60], p: [0, 1.5, .035], c, s: 3, f: 0 })),
    ...JOBS.map(([e], i) => { const a = (i * 60 + 30) * Math.PI / 180; return { k: 'label', text: e, bg: 'rgba(255,255,255,0)', p: [Math.cos(a) * .75, 1.5 + Math.sin(a) * .75, .1], s: 3, h: 99, f: 0, size: .38 }; }),
    { k: 'box', a: [.14, .95, .03], p: [0, .4, 0], c: '#333a48', s: 4, g: 'arrow' }, { k: 'cone', a: [.16, .3], p: [0, .98, 0], c: '#333a48', s: 4, g: 'arrow' }, cyl(.08, .05, [0, 0, .03], '#d0a030', { r: [90, 0, 0], s: 4, g: 'arrow' }),
    tube([[-.9, 2.5, 0], [0, 3.3, 0], [.9, 2.5, 0]], '#c8a070', { s: 5, w: .02 }), cyl(.05, .25, [0, 3.35, -.1], '#888', { r: [90, 0, 0], s: 5 })],
  groups: { arrow: { p: [0, 1.5, .1], an: { t: 'spin', ax: 'z', v: -1.2, at: 6 } } },
  view: [0, 8] });
})();
