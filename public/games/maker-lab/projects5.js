/* Maker Lab projects, part 5: water, Sun, body, earth and maths (see projects.js for the part format). */
(function () {
const { LV, bot, cyl, box, sph, lab, tube, cutRing, hole } = window.MAKER_HELP;
const PROJ = window.MAKER_PROJECTS;
const add = p => { p.cls = LV[p.lvl]; p.lvl = String(p.lvl); PROJ.push(p); };
const CB = '#c8a27a', FOIL = '#e4e8ee';
const S = (a, r) => Math.sin(a * Math.PI / 180) * r, C = (a, r) => Math.cos(a * Math.PI / 180) * r;

// 31 --------------------------------------------------------------
add({ id: 'water-wheel', title: 'Spoon Water Wheel', emoji: '🎡', cat: 'green', lvl: 2, time: '30 min', blurb: 'Make falling water turn a wheel, like a tiny hydro power station.',
  need: [['🥄', '8 plastic spoons (used ones, washed)'], ['💿', '2 old CDs or two cardboard circles'], ['🍢', 'A skewer'], ['🥤', '2 straws or ice-cream sticks for holders'], ['🧺', 'A tray or a tub'], ['🧴', 'A bottle of water']],
  safety: 'An adult uses the glue gun and cuts the sharp point off the skewer.',
  steps: [
    { t: 'Collect 8 plastic spoons, two CDs or card circles, a skewer, two holders, a tray and a bottle of water.' },
    { t: 'Put a tray or tub on the table to catch the water.' },
    { t: 'Ask an adult to glue 8 spoons between the two circles, all facing the same way, like the spokes of a wheel.', adult: true },
    { t: 'Push the skewer through the middle and rest it on two holders, so the wheel can spin freely.' },
    { t: 'Pour water from a bottle onto the spoons. Splash! The wheel spins round and round.' }],
  why: 'Falling water pushes the spoons down, and each push turns the wheel a little more. Long ago, water wheels were used to grind flour. Today, hydro power stations use huge water turbines to make electricity.',
  unique: ['Tie a thread to the skewer with a paper clip on the end. Can your wheel lift it as it turns?', 'Pour from higher and lower. Which spins faster?', 'Use cut bottle caps instead of spoons and compare.'],
  show: '"My wheel turns because falling water pushes the spoons. This is how hydro power works: dams send water through turbines to make clean electricity."',
  parts: [
    ...[0, 1, 2].map(i => ({ k: 'sph', a: [.14], sc: [1, .4, 1.3], p: [-1.6 + i * .35, .05, .7], c: ['#ff5a3c', '#3a8bff', '#2fc76a'][i], half: true, r: [180, 0, 0], ds: true, s: 0, h: 1, f: 0 })), cyl(.6, .02, [.2, .01, .6], '#dfe6ee', { metal: .6, s: 0, h: 1, f: 0 }), cyl(.02, 1.6, [.4, .03, -.6], '#d8b080', { r: [0, 0, 90], s: 0, h: 1, f: 0 }), bot([1.6, 0, 0], { a: [2, .32, 0, 1], s: 0, h: 1, f: 0 }),
    lab('plastic spoons', [-1.3, .4, .7], 0), lab('old CD', [.2, .4, .6], 0), lab('skewer', [.4, .3, -.6], 0), lab('bottle of water', [1.6, 2.3, 0], 0),
    box(3, .1, 1.8, [0, .05, 0], '#6a8aa8', { s: 1 }), box(2.8, .02, 1.6, [0, .1, 0], '#4fb3ff', { o: .5, s: 1, f: 0 }),
    cyl(.5, .02, [0, 0, .28], '#dfe6ee', { r: [90, 0, 0], metal: .6, s: 2, g: 'ww' }), cyl(.5, .02, [0, 0, -.28], '#dfe6ee', { r: [90, 0, 0], metal: .6, s: 2, g: 'ww' }),
    ...[0, 45, 90, 135, 180, 225, 270, 315].flatMap((a, i) => [box(.05, .55, .06, [S(a, .55), C(a, .55), 0], '#ffffff', { r: [0, 0, -a], s: 2, g: 'ww' }),
      { k: 'sph', a: [.16], sc: [1.3, .4, 1], p: [S(a, .9), C(a, .9), 0], r: [0, 0, -a + 90], c: ['#ff5a3c', '#3a8bff', '#2fc76a', '#ffd23b'][i % 4], half: true, ds: true, s: 2, g: 'ww' }]),
    cyl(.025, 1.2, [0, 0, 0], '#d8b080', { r: [90, 0, 0], s: 3, g: 'ww', f: [0, 0, 1] }), box(.1, 1.3, .1, [0, .75, .5], '#ff8fb8', { s: 3 }), box(.1, 1.3, .1, [0, .75, -.5], '#ff8fb8', { s: 3 }),
    bot([-1.3, 3.3, 0], { a: [2, .32, 0, 1], r: [0, 0, -125], s: 4, f: 0 }),
    { k: 'sph', a: [.01], p: [-.15, 2.2, 0], s: 4, f: 0, an: { t: 'drops', path: [[.35, 2.1, 0], [.7, 1.2, 0], [.75, .15, 0]], spread: [.1, 0, .25], every: .04, dur: .8 } }],
  groups: { ww: { p: [0, 1.35, 0], an: { t: 'spin', ax: 'z', v: -1.6, at: 4 } } },
  view: [15, 15] });

// 32 --------------------------------------------------------------
add({ id: 'rain-gauge', title: 'Bottle Rain Gauge', emoji: '🌧️', cat: 'science', lvl: 1, time: '20 min', blurb: 'Measure how much rain falls, like a real weather scientist.',
  need: [['🧴', '1 plastic bottle with straight sides'], ['🪨', 'A few pebbles'], ['📏', 'A ruler and a strip of paper'], ['🖊️', 'A marker'], ['🩹', 'Tape']],
  safety: 'An adult cuts the bottle and covers the cut edge with tape.',
  steps: [
    { t: 'Collect a bottle, some pebbles, a ruler, a paper strip and a marker.' },
    { t: 'Ask an adult to cut the top off the bottle.', adult: true },
    { t: 'Put pebbles in the bottom so it does not tip over. Pour in water just above the pebbles. This is your zero line.' },
    { t: 'Stick a paper strip on the side. Use the ruler to mark 1, 2, 3 centimetres, starting from the water line.' },
    { t: 'Turn the top part upside down and put it in like a funnel.' },
    { t: 'Keep it in an open place. After rain, read how many centimetres fell, and write it in your weather diary!' }],
  why: 'The funnel catches the rain that falls on the top of the bottle, and the scale shows how deep that rain would be on flat ground. Weather offices measure rain like this every day to help farmers and to warn about floods.',
  unique: ['Keep a rain diary for a whole month and make a bar graph.', 'Put two gauges in different places, like a garden and a balcony. Do they get the same rain?', 'Find out your city\'s rainfall in the monsoon and compare.'],
  show: '"Rain is measured in millimetres or centimetres. My gauge collects rain and the scale shows how much fell. The India Meteorological Department measures rain like this all over the country."',
  parts: [
    bot([-1.2, 0, 0], { s: 0, h: 1, f: 0 }), ...[[.2, .4], [.4, .7], [.6, .35], [.35, .1]].map(([x, z]) => sph(.12, [x, .1, z], '#9a9a9a', { s: 0, h: 1, f: 0 })), box(1.6, .02, .12, [1.2, .02, -.5], '#ffd23b', { s: 0, h: 1, f: 0 }),
    lab('bottle', [-1.2, 3.4, 0], 0), lab('pebbles', [.4, .5, .4], 0), lab('ruler', [1.2, .3, -.5], 0),
    bot([0, 0, 0], { s: 1, h: 2 }), cutRing(2.25, .47, 1),
    bot([0, 0, 0], { a: [3, .45, 0, .75], cap: false, s: 2 }), bot([1.3, -2.25, 0], { a: [3, .45, .75, 1], s: 2, h: 5 }),
    ...[[.15, .1], [-.2, .15], [.05, -.2], [-.15, -.15], [.22, -.1]].map(([x, z]) => sph(.12, [x, .14, z], '#9a9a9a', { s: 3 })), { k: 'cyl', a: [.43, .43, .32], p: [0, .17, 0], c: '#4fb3ff', o: .5, s: 3, f: 0 },
    box(.16, 1.6, .01, [0, 1.15, .455], '#ffffff', { s: 4, f: 0 }), ...[0, 1, 2, 3, 4, 5].map(i => box(i % 5 ? .07 : .12, .015, .012, [-.03, .35 + i * .3, .46], '#222', { s: 4, f: 0 })), ...[1, 2, 3, 4].map(i => lab(String(i), [.25, .35 + i * .3, .5], 4, { h: 99, size: .18 })),
    bot([0, 3.25, 0], { a: [3, .45, .75, 1], cap: false, r: [180, 0, 0], s: 5, f: [0, 1.5, 0] }),
    { k: 'cyl', a: [.43, .43, .6], p: [0, .63, 0], c: '#4fb3ff', o: .55, s: 6, f: 0, an: { t: 'grow', ax: 'y', h: .6, dur: 5 } },
    ...[-.6, 0, .6].map(x => sph(.38, [x, 3.6, 0], '#c8d0dc', { s: 6, f: 0, nofit: true })), { k: 'sph', a: [.01], p: [0, 3.3, 0], s: 6, f: 0, an: { t: 'drops', to: [0, .5, 0], spread: [1.4, 0, 1], every: .05, dur: .8 } }],
  view: [20, 18] });

// 33 --------------------------------------------------------------
const HOURS = [['8', -60], ['10', -30], ['12', 0], ['2', 30], ['4', 60]];
add({ id: 'sundial', title: 'Paper Plate Sundial', emoji: '🕰️', cat: 'science', lvl: 2, time: '15 min + a sunny day', blurb: 'Tell the time with a shadow, the oldest clock in the world.',
  need: [['🍽️', 'A paper plate'], ['✏️', 'A pencil'], ['🖍️', 'A marker'], ['🟤', 'A little clay or tape'], ['⏰', 'A clock or watch, just for the first day']],
  safety: 'Never look straight at the Sun.',
  steps: [
    { t: 'Collect a paper plate, a pencil, a marker and some clay.' },
    { t: 'Put the paper plate on flat ground in a sunny place.' },
    { t: 'Push the pencil through the middle so it stands up straight. Fix it with clay.' },
    { t: 'Every hour, mark where the shadow of the pencil falls, and write the time next to it.' },
    { t: 'The next sunny day, put the plate in the same place. Read the time from the shadow, with no clock!' }],
  why: 'As the Earth spins, the Sun seems to move across the sky from east to west. So the pencil\'s shadow moves around the plate like the hand of a clock. People told time with sundials for thousands of years, and Jantar Mantar in Jaipur has a giant stone sundial.',
  unique: ['Draw the shadow at 12 noon in different months. Is it the same length?', 'Make a big sundial in the school ground with a stick and stones.', 'Look up the Samrat Yantra at Jantar Mantar and make a poster about it.'],
  show: '"The Sun seems to move across the sky because the Earth is turning. My sundial uses the moving shadow of a pencil to show the time, like the giant sundial at Jantar Mantar in Jaipur."',
  parts: [
    cyl(1.2, .05, [-1, .025, 0], '#ffffff', { s: 0, h: 1, f: 0 }), cyl(.05, 1.4, [1.2, .05, .5], '#ffcf3f', { r: [0, 0, 90], s: 0, h: 1, f: 0 }), sph(.2, [1.2, .15, -.5], '#a0603a', { s: 0, h: 1, f: 0 }),
    lab('paper plate', [-1, .4, 0], 0), lab('pencil', [1.2, .4, .5], 0), lab('clay', [1.2, .5, -.5], 0),
    cyl(1.4, .05, [0, .025, 0], '#ffffff', { s: 1 }), { k: 'torus', a: [1.4, .05], p: [0, .05, 0], r: [90, 0, 0], c: '#f0f0f0', s: 1, f: 0 },
    cyl(.05, 1.2, [0, .65, 0], '#ffcf3f', { s: 2 }), { k: 'cone', a: [.05, .12], p: [0, 1.31, 0], c: '#f2c0a0', s: 2 }, sph(.16, [0, .1, 0], '#a0603a', { s: 2, f: 0 }),
    ...HOURS.flatMap(([h, a]) => [box(.05, .012, .3, [S(a, 1.1), .06, C(a, 1.1)], '#333', { r: [0, a, 0], s: 3, f: 0 }), lab(h, [S(a, 1.38), .25, C(a, 1.38)], 3, { h: 99, size: .22 })]),
    { k: 'box', a: [1.05, .012, .08], p: [.52, 0, 0], c: '#2a2a3a', o: .75, s: 3, g: 'shadow', f: 0 },
    sph(.45, [0, 4.5, -1.8], '#ffd23b', { glow: '#ffb703', g: 'sun', s: 1, f: 0, nofit: true })],
  groups: { sun: { r: [0, 0, 60], an: { t: 'swing', ax: 'z', deg: -120, per: 7, at: 4 } }, shadow: { p: [0, .06, 0], r: [0, 0, 0], an: { t: 'swing', ax: 'y', deg: -180, per: 7, at: 4 } } },
  view: [10, 45] });

// 34 --------------------------------------------------------------
add({ id: 'lungs-model', title: 'Breathing Lungs Model', emoji: '🫁', cat: 'science', lvl: 2, time: '30 min', blurb: 'See how your lungs fill with air, using a bottle and balloons.',
  need: [['🧴', '1 plastic bottle'], ['🎈', '3 balloons: 2 small, 1 big'], ['🥤', '2 straws (or a Y-shaped connector)'], ['🟤', 'Clay or play-dough'], ['🩹', 'Tape and a rubber band']],
  safety: 'An adult cuts the bottle and covers the cut edge with tape.',
  steps: [
    { t: 'Collect a bottle, three balloons, two straws, some clay and tape.' },
    { t: 'Ask an adult to cut the bottom off the bottle.', adult: true },
    { t: 'Tape two straws together in a Y shape. Fix a small balloon on each lower end. These are the lungs.' },
    { t: 'Push the lungs into the bottle through the neck. Seal the neck around the straw with clay.' },
    { t: 'Cut the neck off the big balloon. Stretch it over the open bottom and tie a little knot in the middle. This is the diaphragm.' },
    { t: 'Gently pull the knot down: the lungs fill with air! Push it up: the air goes out. That is breathing!' }],
  why: 'When the diaphragm is pulled down, there is more space inside the bottle, so air rushes in through the straws and fills the balloon lungs. When it goes back up, the air is pushed out. Your diaphragm muscle under your lungs does this every time you breathe.',
  unique: ['Put your hand on your tummy and breathe deeply. Can you feel your own diaphragm move?', 'Count how many breaths you take in one minute, before and after running.', 'Draw and label the parts on the bottle: windpipe, lungs, diaphragm.'],
  show: '"My model shows how we breathe. When the diaphragm moves down, air rushes into the lungs. When it moves up, air goes out. Clean air and exercise keep our lungs healthy."',
  parts: [
    bot([-1.4, 0, 0], { s: 0, h: 1, f: 0 }), ...[[.2, .6, .15, '#ff8fb8'], [.6, .6, .15, '#ff8fb8'], [1.2, .6, .22, '#3a8bff']].map(([x, z, r, c]) => sph(r, [x, r, z], c, { s: 0, h: 1, f: 0 })), cyl(.03, 1.4, [.5, .03, -.4], '#ffffff', { r: [0, 0, 90], s: 0, h: 1, f: 0 }), sph(.2, [1.5, .15, -.5], '#a0603a', { s: 0, h: 1, f: 0 }),
    lab('bottle', [-1.4, 3.4, 0], 0), lab('balloons', [.7, .55, .6], 0), lab('straws', [.5, .3, -.4], 0), lab('clay', [1.5, .5, -.5], 0),
    bot([0, 0, 0], { s: 1, h: 2 }), cutRing(.6, .47, 1),
    bot([0, .5, 0], { a: [3, .45, .2, 1], cap: false, s: 2 }),
    tube([[0, 3.9, 0], [0, 2.75, 0]], '#ffffff', { s: 3, w: .04 }), tube([[0, 2.75, 0], [-.22, 2.45, 0]], '#ffffff', { s: 3, w: .04 }), tube([[0, 2.75, 0], [.22, 2.45, 0]], '#ffffff', { s: 3, w: .04 }),
    sph(.2, [-.24, 2.2, 0], '#ff8fb8', { sc: [1, 1.3, 1], s: 3, an: { t: 'breathe', per: 3, amt: .55, at: 6 } }), sph(.2, [.24, 2.2, 0], '#ff8fb8', { sc: [1, 1.3, 1], s: 3, an: { t: 'breathe', per: 3, amt: .55, at: 6 } }),
    lab('lungs', [.9, 2.2, 0], 3), cyl(.17, .14, [0, 3.48, 0], '#a0603a', { s: 4 }),
    cyl(.47, .02, [0, 0, 0], '#3a8bff', { s: 5, g: 'dia' }), sph(.07, [0, -.08, 0], '#3a8bff', { s: 5, g: 'dia' }), lab('diaphragm', [1, 1.1, 0], 5),
    { k: 'sph', a: [.01], p: [0, 4.4, 0], s: 6, f: 0, an: { t: 'drops', to: [0, 3.5, 0], spread: [.3, 0, .3], c: '#dff3ff', every: .1, dur: .6, size: .04 } }],
  groups: { dia: { p: [0, 1.11, 0], an: { t: 'slide', d: [0, -.35, 0], per: 3, at: 6 } } },
  view: [20, 10] });

// 35 --------------------------------------------------------------
add({ id: 'volcano', title: 'Erupting Volcano', emoji: '🌋', cat: 'science', lvl: 2, time: '40 min', blurb: 'Build a mountain and make foamy lava bubble out of it!',
  need: [['🧴', 'A small plastic bottle'], ['🟤', 'Clay, mud, or old newspaper with glue'], ['🧂', 'Baking soda (2 spoons)'], ['🍶', 'Vinegar (half a cup)'], ['🔴', 'Red food colour and a drop of dish soap'], ['🧺', 'A big tray']],
  safety: 'Do it outside or on a tray. Do not lean over the volcano: vinegar stings the eyes. Do not drink any of it.',
  steps: [
    { t: 'Collect a small bottle, clay or newspaper, baking soda, vinegar, red colour, dish soap and a big tray.' },
    { t: 'Stand the small bottle in the middle of the tray.' },
    { t: 'Build a mountain around the bottle with clay, mud or newspaper and glue. Leave the top of the bottle open.' },
    { t: 'Paint your volcano and add little paper trees.' },
    { t: 'Put two spoons of baking soda, a drop of red colour and a squirt of dish soap into the bottle.' },
    { t: 'Pour in the vinegar and step back. Whoosh! Red foamy lava bubbles out and flows down the mountain!' }],
  why: 'Baking soda is a base and vinegar is an acid. When they mix, they react and make lots of carbon dioxide gas very quickly. The gas bubbles push the soapy, foamy "lava" up and out of the bottle. Real volcanoes erupt when hot gas and melted rock push up from deep inside the Earth.',
  unique: ['Try warm vinegar and cold vinegar. Which eruption is bigger?', 'Add a little glitter to the lava for a sparkly eruption.', 'Find Barren Island in the Andaman Sea: it is India\'s only active volcano!'],
  show: '"My volcano shows a chemical reaction. Baking soda and vinegar make carbon dioxide gas, which pushes the foam out. Real volcanoes, like Barren Island in India, erupt when gas and melted rock push up."',
  parts: [
    bot([-1.4, 0, -.4], { a: [1.6, .3, 0, 1], s: 0, h: 1, f: 0 }), box(.7, .4, .5, [-.3, .2, .7], '#8a5a3a', { s: 0, h: 1, f: 0 }), box(.3, .45, .2, [.6, .22, -.5], '#f2f2f2', { s: 0, h: 1, f: 0 }), cyl(.15, .5, [1.2, .25, .4], '#f0e8c8', { o: .8, s: 0, h: 1, f: 0 }), cyl(.06, .2, [1.7, .1, -.3], '#e03a3a', { s: 0, h: 1, f: 0 }),
    lab('small bottle', [-1.4, 2, -.4], 0), lab('clay', [-.3, .6, .7], 0), lab('baking soda', [.6, .65, -.5], 0), lab('vinegar', [1.2, .75, .4], 0), lab('red colour', [1.7, .45, -.3], 0),
    box(3.2, .08, 3, [0, .04, 0], '#9aa0aa', { s: 1 }), bot([0, .08, 0], { a: [1.6, .3, 0, 1], cap: false, s: 1 }),
    { k: 'cone', a: [1.5, 1.6], p: [0, .88, 0], c: '#8a5a3a', s: 2, f: [0, 2, 0] }, cyl(.18, .12, [0, 1.62, 0], '#3a2a1a', { s: 2, f: 0 }),
    ...[[.9, .5], [-.8, .7], [.3, -1], [-.6, -.8], [1, -.4]].map(([x, z]) => ({ k: 'cone', a: [.15, .4], p: [x * 1.25, .3, z * 1.25], c: '#2fa85a', s: 3 })), ...[[.5, .4], [-.4, .3], [.1, -.55]].map(([x, z]) => ({ k: 'sph', a: [.14], sc: [1.3, .4, 1], p: [x, .9, z], c: '#5aa04a', s: 3, f: 0 })),
    sph(.12, [0, 1.75, 0], '#ffffff', { s: 4 }), lab('baking soda', [.8, 2, 0], 4),
    sph(.25, [0, 1.75, 0], '#ff5a2a', { s: 5, f: 0, an: { t: 'pulse', c: '#ff3a1a', s: .5, v: 2 } }), sph(.15, [.1, 1.95, .05], '#ff8a3a', { s: 5, f: 0, an: { t: 'bob', amp: .1, v: 3 } }),
    { k: 'sph', a: [.01], p: [0, 1.8, 0], s: 5, f: 0, an: { t: 'drops', to: [0, .12, 0], spread: [3.4, 0, 3.4], tight: true, c: '#ff4a1a', c2: '#ff9a3a', every: .03, dur: 1.4, size: .08 } }],
  view: [30, 28] });

// 36 --------------------------------------------------------------
add({ id: 'periscope', title: 'Carton Periscope', emoji: '🔭', cat: 'science', lvl: 2, time: '35 min', blurb: 'See over walls with two mirrors and a juice carton, like a submarine!',
  need: [['🧃', '2 empty juice or milk cartons'], ['🪞', '2 small flat mirrors (or shiny CD pieces)'], ['🩹', 'Strong tape'], ['✂️', 'Scissors']],
  safety: 'An adult cuts the windows and handles the mirrors. Mirrors can break, so tape their edges.',
  steps: [
    { t: 'Collect two empty cartons, two small mirrors and strong tape.' },
    { t: 'Open the tops of the cartons and tape them together end to end, to make one tall tube.' },
    { t: 'Ask an adult to cut a window near the top on the front, and another near the bottom on the back.', adult: true },
    { t: 'Ask an adult to fix a mirror behind each window at a slant, like a slide, with the shiny sides facing each other.', adult: true },
    { t: 'Hide behind a wall and look into the bottom window. You can see what is over the wall!' }],
  why: 'Light travels in straight lines and bounces off mirrors. The top mirror bounces light from over the wall down the tube, and the bottom mirror bounces it into your eye. Submarines use periscopes to see above the water.',
  unique: ['Make an extra-tall periscope with three cartons to see over a bigger wall.', 'Make a sideways periscope to look around corners.', 'Decorate it like a submarine and play spy games.'],
  show: '"Light travels in straight lines and reflects off mirrors. My periscope uses two mirrors to bend the path of light, so I can see over a wall. Submarines use the same idea."',
  parts: [
    box(.55, 1.3, .55, [-1.2, .65, 0], '#ffffff', { s: 0, h: 1, f: 0 }), box(.55, 1.3, .55, [-.4, .65, 0], '#ffe08a', { s: 0, h: 1, f: 0 }), ...[[.6, .6], [1.2, .6]].map(([x, z]) => box(.5, .02, .5, [x, .01, z], '#dfe8f2', { metal: .9, rough: .1, s: 0, h: 1, f: 0 })),
    lab('2 cartons', [-.8, 1.6, 0], 0), lab('2 small mirrors', [.9, .3, .6], 0),
    { k: 'box', a: [.6, 2.8, .6], p: [0, 1.4, 0], c: '#ffe08a', o: .55, s: 1 }, box(.61, .05, .61, [0, 1.4, 0], '#e03a3a', { s: 1, f: 0 }),
    box(.5, .5, .02, [0, 2.4, .31], '#20243a', { s: 2, f: 0 }), box(.5, .5, .02, [0, .4, -.31], '#20243a', { s: 2, f: 0 }),
    { k: 'box', a: [.55, .02, .8], p: [0, 2.4, 0], r: [45, 0, 0], c: '#dfe8f2', metal: .9, rough: .1, s: 3 }, { k: 'box', a: [.55, .02, .8], p: [0, .4, 0], r: [45, 0, 0], c: '#dfe8f2', metal: .9, rough: .1, s: 3 },
    box(3, 2, .3, [0, 1, 1.3], '#c0603a', { s: 4, nofit: false }), ...[0, 1, 2, 3].flatMap(r => [0, 1, 2, 3, 4].map(c => box(.55, .02, .31, [-1.2 + c * .6 + (r % 2) * .3, .25 + r * .5, 1.3], '#e8d0b0', { s: 4, f: 0 }))),
    { k: 'star', a: [.35], p: [0, 2.4, 3], c: '#ffd23b', s: 4 }, sph(.18, [0, .4, -1.1], '#ffffff', { s: 4 }), sph(.08, [0, .4, -.95], '#2a4a8a', { s: 4, f: 0 }),
    { k: 'sph', a: [.01], p: [0, 2.4, 2.9], s: 4, f: 0, an: { t: 'drops', path: [[0, 2.4, 0], [0, .4, 0], [0, .4, -1]], c: '#fff3a0', every: .15, dur: 1.4, size: .05 } }],
  view: [70, 15] });

// 37 --------------------------------------------------------------
add({ id: 'catapult', title: 'Ice-Cream Stick Catapult', emoji: '🎯', cat: 'science', lvl: 2, time: '20 min', blurb: 'Launch paper balls with a tiny catapult made of sticks and rubber bands.',
  need: [['🍦', '9 ice-cream sticks'], ['🪢', '4 rubber bands'], ['🔵', 'A bottle cap'], ['📄', 'Scrap paper for soft balls'], ['🧴', 'Glue']],
  safety: 'Launch only soft paper balls. Never aim at people, animals or windows.',
  steps: [
    { t: 'Collect 9 ice-cream sticks, 4 rubber bands, a bottle cap, scrap paper and glue.' },
    { t: 'Stack 7 sticks and tie both ends tightly with rubber bands.' },
    { t: 'Put the other 2 sticks together and tie only one end with a rubber band.' },
    { t: 'Open the two loose sticks a little and push the stack in between them, near the tied end. Hold it with a rubber band in a cross.' },
    { t: 'Glue the bottle cap on the top stick, near the free end. Roll a small paper ball and put it in the cap.' },
    { t: 'Press the cap end down and let go. Launch! Move the stack forward or back to change how far it flies.' }],
  why: 'When you press the top stick down, it bends and stores energy, like a stretched spring. This is called potential energy. When you let go, it turns into movement energy, called kinetic energy, and flings the ball into the air.',
  unique: ['Draw a target on paper and score points with your friends.', 'Measure how far the ball goes with the stack in 3 different places.', 'Launch a paper ball, a cotton ball and a bottle cap. Which goes furthest?'],
  show: '"My catapult stores energy when I bend the stick, and releases it to launch the ball. The stack is the fulcrum: moving it changes how far the ball flies. Catapults were used long ago to throw stones over castle walls."',
  parts: [
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => box(1.6, .03, .18, [-.6 + (i % 3) * .1, .02 + Math.floor(i / 3) * .03, -.5 + (i % 3) * .3], '#f0d090', { s: 0, h: 1, f: 0 })), ...[0, 1, 2, 3].map(i => ({ k: 'torus', a: [.15, .025], p: [1.0 + i * .3, .03, .6], r: [90, 0, 0], c: '#ff8fb8', s: 0, h: 1, f: 0 })), cyl(.16, .1, [1.5, .05, -.4], '#3a8bff', { s: 0, h: 1, f: 0 }),
    lab('9 ice-cream sticks', [-.5, .4, -.2], 0), lab('rubber bands', [1.4, .35, .6], 0), lab('bottle cap', [1.5, .4, -.4], 0),
    ...[0, 1, 2, 3, 4, 5, 6].map(i => box(.18, .03, 1.6, [0, .03 + i * .032, 0], '#f0d090', { s: 1, f: [0, 1 + i * .1, 0] })), ...[-.7, .7].map(z => ({ k: 'torus', a: [.14, .025], sc: [1, 1.5, 1], p: [0, .14, z], r: [0, 90, 0], c: '#ff8fb8', s: 1, f: 0 })),
    box(2.2, .03, .18, [.2, .015, 0], '#f0d090', { s: 2 }), { k: 'box', a: [2.2, .03, .18], p: [1.1, 0, 0], c: '#e8c880', s: 2, g: 'arm' }, { k: 'torus', a: [.12, .025], sc: [1, 1.4, 1], p: [-.82, .05, 0], r: [0, 90, 0], c: '#ff8fb8', s: 2, f: 0 },
    { k: 'torus', a: [.16, .025], p: [0, .28, 0], r: [90, 0, 45], c: '#ff8fb8', s: 3, f: 0 },
    { k: 'cyl', a: [.15, .13, .1], p: [2.0, .07, 0], c: '#3a8bff', open: true, ds: true, s: 4, g: 'arm' }, sph(.12, [1.03, .78, 0], '#ffffff', { s: 4, an: { t: 'arc', d: [-3.2, -.65, 0], h: 2.2, per: 2.6, at: 5 } }),
    ...[0, 1, 2].map(i => ({ k: 'ring', a: [.15 + i * .25, .25 + i * .25], p: [-2.2, .01, 0], r: [-90, 0, 0], c: ['#e03a3a', '#ffffff', '#e03a3a'][i], s: 5, f: 0 }))],
  groups: { arm: { p: [-.9, .06, 0], r: [0, 0, 15], an: { t: 'swing', ax: 'z', deg: -12, per: 2.6, at: 5 } } },
  view: [20, 22], zoom: .8 });

// 38 --------------------------------------------------------------
const ROWC = ['#e03a3a', '#ff8c1a', '#ffd23b', '#2fc76a', '#3a8bff'];
add({ id: 'cap-abacus', title: 'Bottle Cap Abacus', emoji: '🧮', cat: 'science', lvl: 1, time: '40 min', blurb: 'Count, add and take away with a colourful abacus made of bottle caps.',
  need: [['🔵', '25 bottle caps in 5 colours'], ['🍢', '5 long skewers'], ['📦', 'A shoebox lid or 4 strong sticks for the frame'], ['🧴', 'Glue']],
  safety: 'An adult makes the holes in the caps and cuts the sharp points off the skewers.',
  steps: [
    { t: 'Collect 25 bottle caps, 5 skewers and a shoebox lid.' },
    { t: 'Stand the shoebox lid on its side as a frame. Ask an adult to cut off the long top side, so it is open.', adult: true },
    { t: 'Ask an adult to push 5 skewers across the frame, one above the other.', adult: true },
    { t: 'Ask an adult to make a hole in every cap. Thread 5 caps of one colour on each skewer.', adult: true },
    { t: 'Count by sliding caps from left to right. Show 3 plus 2 makes 5, or count in fives to 25!' }],
  why: 'An abacus helps us see numbers. Sliding caps across is adding, and sliding them back is taking away. Each row of 5 helps us count in fives. People have used the abacus for thousands of years, and abacus maths is still taught in India today.',
  unique: ['Use 10 caps on each row to count up to 100.', 'Make number cards and race a friend to show the number on the abacus.', 'Use one row for tens and one for ones to show bigger numbers.'],
  show: '"My abacus helps me count, add and take away. Each colour row has 5 caps, so I can count in fives. The abacus is one of the oldest counting tools in the world."',
  parts: [
    ...[0, 1, 2, 3, 4].flatMap(r => [0, 1, 2, 3, 4].map(i => cyl(.13, .1, [-1.6 + i * .3, .05 + (r % 2) * .0, -.8 + r * .4], ROWC[r], { s: 0, h: 1, f: 0 }))), ...[0, 1, 2, 3, 4].map(i => cyl(.02, 2.4, [.9, .02, -.8 + i * .1], '#d8b080', { r: [0, 0, 90], s: 0, h: 1, f: 0 })),
    lab('25 bottle caps', [-1, .4, 0], 0), lab('5 skewers', [.9, .3, -.4], 0),
    box(.14, 2.3, .3, [-1.7, 1.15, 0], '#a8805a', { s: 1 }), box(.14, 2.3, .3, [1.7, 1.15, 0], '#a8805a', { s: 1 }), box(3.54, .14, .3, [0, .07, 0], '#a8805a', { s: 1 }),
    ...[0, 1, 2, 3, 4].map(r => cyl(.025, 3.3, [0, .5 + r * .38, 0], '#d8b080', { r: [0, 0, 90], s: 2, f: [-2, 0, 0] })),
    ...[0, 1, 2, 3, 4].flatMap(r => [0, 1, 2, 3, 4].map(i => { const moving = i >= 5 - [3, 2, 5, 1, 4][r]; return cyl(.15, .14, [-1.5 + i * .17, .5 + r * .38, 0], ROWC[r], { r: [0, 0, 90], s: 3, f: [-1.5, 0, 0], an: moving ? { t: 'slide', d: [2.1, 0, 0], per: 4, at: 4 } : null }); })),
    lab('3 + 2 = 5', [0, 2.6, 0], 4, { h: 99, bg: '#fff3b0', size: .34 })],
  view: [0, 15] });
})();
