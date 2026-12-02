/* Maker Lab projects, part 4: motors, alarms, solar and automatic watering (see projects.js for the part format). */
(function () {
const { LV, bot, cyl, box, sph, lab, tube, cutRing, hole, plant } = window.MAKER_HELP;
const PROJ = window.MAKER_PROJECTS;
const add = p => { p.cls = LV[p.lvl]; p.lvl = String(p.lvl); PROJ.push(p); };
const CB = '#c8a27a', FOIL = '#e4e8ee';
const S = (a, r) => Math.sin(a * Math.PI / 180) * r, C = (a, r) => Math.cos(a * Math.PI / 180) * r;
// a small 3 V toy motor; axis 'z' (default) or 'x'
const motor = (p, s, o) => { o = o || {}; const rx = o.axis === 'x' ? [0, 0, 90] : [90, 0, 0], g = o.g;
  const sh = o.axis === 'x' ? [p[0] + (o.flip ? .32 : -.32), p[1], p[2]] : [p[0], p[1], p[2] + .32];
  return [cyl(.2, .5, p, '#c0c6d0', { r: rx, metal: .6, rough: .3, s, g, f: o.f, h: o.h != null ? o.h : (s === 0 ? 1 : undefined) }), cyl(.21, .06, o.axis === 'x' ? [p[0] + (o.flip ? -.25 : .25), p[1], p[2]] : [p[0], p[1], p[2] - .25], '#d0302a', { r: rx, s, g, f: o.f, h: o.h != null ? o.h : (s === 0 ? 1 : undefined) }), cyl(.03, .22, sh, '#e0e0e0', { r: rx, metal: .8, s, g, f: o.f, h: o.h != null ? o.h : (s === 0 ? 1 : undefined) })]; };
// a battery holder with two AA cells
const batt = (p, s, o) => { o = o || {}; const h = s === 0 ? 1 : undefined; return [box(.7, .2, .45, p, '#2a2a2e', { s, h, g: o.g, f: o.f }), ...[-.1, .1].map(z => cyl(.09, .5, [p[0], p[1] + .1, p[2] + z], z < 0 ? '#ffd23b' : '#2fc76a', { r: [0, 0, 90], s, h, g: o.g, f: o.f }))]; };
const wire = (pts, c, s, o) => tube(pts, c, Object.assign({ s, w: .022, f: 0 }, o));
const buzzer = (p, s, o) => [cyl(.2, .14, p, '#1d1d22', Object.assign({ s, h: s === 0 ? 1 : undefined }, o)), { k: 'ring', a: [.04, .08], p: [p[0], p[1] + .072, p[2]], r: [-90, 0, 0], c: '#666', s, h: s === 0 ? 1 : undefined, f: 0, g: o && o.g }];
const solar = (p, s, o) => { o = o || {}; const out = [box(1.3, .05, .85, p, '#173a7a', { s, g: o.g, metal: .3, rough: .3 })];
  for (let i = -2; i <= 2; i++) out.push(box(.01, .052, .85, [p[0] + i * .26, p[1] + .002, p[2]], '#8ab0e0', { s, g: o.g, f: 0 }));
  for (let j = -1; j <= 1; j++) out.push(box(1.3, .052, .01, [p[0], p[1] + .002, p[2] + j * .28], '#8ab0e0', { s, g: o.g, f: 0 })); return out; };
const sunP = (p, s) => sph(.45, p, '#ffd23b', { glow: '#ffb703', s, f: 0, nofit: true });

// 22 --------------------------------------------------------------
add({ id: 'mini-fan', title: 'Mini Electric Fan', emoji: '🌀', cat: 'tech', lvl: 2, time: '35 min', blurb: 'Build a real spinning fan with a toy motor and two batteries.',
  need: [['⚙️', 'A small 3 V toy motor (from an old toy, or a hobby shop)'], ['🔋', '2 AA batteries in a holder'], ['🍦', '4 ice-cream sticks'], ['🔵', 'A bottle cap'], ['🧻', 'A kitchen-roll tube'], ['📦', 'A small box']],
  safety: 'Use a small toy motor with AA batteries only. Keep fingers and hair away from the spinning blades. An adult uses the glue gun.',
  steps: [
    { t: 'Collect a toy motor, two batteries in a holder, four ice-cream sticks, a bottle cap, a kitchen-roll tube and a small box.' },
    { t: 'Make a stand: glue the kitchen-roll tube on top of the small box.' },
    { t: 'Ask an adult to fix the motor on top of the tube, with its shaft pointing forward.', adult: true },
    { t: 'Glue the four ice-cream sticks onto the bottle cap like a plus sign. Twist each stick a little, like fan blades.' },
    { t: 'Ask an adult to push the middle of the cap onto the motor shaft.', adult: true },
    { t: 'Join the two motor wires to the battery holder, one to plus and one to minus.' },
    { t: 'Put in the batteries. Whirr! Your fan spins and blows air. Swap the wires to make it spin the other way!' }],
  why: 'A motor turns electricity into movement. Inside it, magnets push and pull on a coil of wire when electricity flows, which makes the shaft spin. The twisted blades push air forwards, and that is the breeze you feel.',
  unique: ['Add a paper-clip switch in one wire, like the Light-Up Circuit House, to turn it on and off.', 'Try 2, 3 and 4 blades. Which fan blows a paper strip the furthest?', 'Put a small cup of water with ice in front of it for a mini "air cooler".'],
  show: '"My fan uses a motor, which changes electricity into movement. The twisted blades push the air. If I swap the battery wires, the motor turns the other way."',
  parts: [
    ...motor([-1.6, .2, .4], 0, { axis: 'x', f: 0 }), ...batt([0, .1, .9], 0, { f: 0 }), ...[0, 1, 2, 3].map(i => box(1, .03, .17, [1.3, .02 + i * .03, -.2 + i * .05], '#f0d090', { s: 0, h: 1, f: 0 })), cyl(.16, .12, [1.6, .06, .8], '#e03a3a', { s: 0, h: 1, f: 0 }), cyl(.2, 1.4, [-.4, .2, -.8], '#d9b48a', { r: [0, 0, 90], s: 0, h: 1, f: 0 }),
    lab('toy motor', [-1.6, .6, .4], 0), lab('batteries', [0, .5, .9], 0), lab('ice-cream sticks', [1.3, .4, -.2], 0), lab('cap', [1.6, .4, .8], 0), lab('tube', [-.4, .6, -.8], 0),
    box(1.8, .3, 1.4, [0, .15, 0], CB, { s: 1 }), cyl(.2, 1.8, [0, 1.2, -.2], '#d9b48a', { s: 1 }),
    ...motor([0, 2.3, -.1], 2),
    ...[1].flatMap(() => { const out = [cyl(.16, .12, [0, 0, 0], '#e03a3a', { r: [90, 0, 0], s: 3, h: 4, g: 'fan0' })]; [0, 90, 180, 270].forEach(a => out.push(box(.18, 1.0, .03, [S(a, .55), C(a, .55), 0], '#f0d090', { r: [0, 25, -a], s: 3, h: 4, g: 'fan0' }))); return out; }),
    ...[1].flatMap(() => { const out = [cyl(.16, .12, [0, 0, 0], '#e03a3a', { r: [90, 0, 0], s: 4, g: 'fan', f: [0, 0, 1.5] })]; [0, 90, 180, 270].forEach(a => out.push(box(.18, 1.0, .03, [S(a, .55), C(a, .55), 0], '#f0d090', { r: [0, 25, -a], s: 4, g: 'fan', f: [0, 0, 1.5] }))); return out; }),
    ...batt([.45, .4, .35], 5), wire([[.15, .42, .35], [0, .6, .1], [-.05, 1.6, -.05], [-.08, 2.25, -.2]], '#e03a3a', 5), wire([[.75, .42, .35], [.2, .6, 0], [.08, 1.6, -.05], [.08, 2.25, -.2]], '#222', 5),
    { k: 'sph', a: [.01], p: [0, 2.3, .6], s: 6, f: 0, an: { t: 'drops', to: [0, 2.3, 3], spread: [1.4, 1.4, 0], c: '#ffffff', every: .05, dur: .8, size: .03 } }],
  groups: { fan0: { p: [1.5, .2, .9], r: [-90, 0, 0] }, fan: { p: [0, 2.3, .38], an: { t: 'spin', ax: 'z', v: 6, at: 6 } } },
  view: [30, 15] });

// 23 --------------------------------------------------------------
add({ id: 'fan-boat', title: 'Bottle Fan Boat', emoji: '🚤', cat: 'tech', lvl: 3, time: '45 min', blurb: 'A twin-bottle boat pushed across the water by a motor propeller.',
  need: [['🧴', '2 plastic bottles with caps'], ['📦', 'Stiff cardboard or ice-cream sticks for the deck'], ['⚙️', 'A small 3 V toy motor'], ['🌀', 'A small plastic propeller (or card blades on a bottle cap)'], ['🔋', '2 AA batteries in a holder'], ['🩹', 'Waterproof tape']],
  safety: 'Keep the batteries and wires on top of the deck, away from water. Play in a tub or bucket with an adult, never near a pond or tank.',
  steps: [
    { t: 'Collect two bottles with caps, cardboard, a toy motor, a propeller, a battery holder and tape.' },
    { t: 'Lay the two bottles side by side, caps at the front.' },
    { t: 'Tape a cardboard deck on top of both bottles.' },
    { t: 'Ask an adult to glue the motor on a small block at the back, with the shaft pointing backwards.', adult: true },
    { t: 'Push the propeller onto the motor shaft.' },
    { t: 'Put the battery holder in the middle of the deck and join the wires to the motor.' },
    { t: 'Float it in a tub of water and switch on. The propeller pushes air backwards, and the boat moves forwards!' }],
  why: 'The propeller throws air backwards, and the air pushes the boat forwards, which is Newton\'s third law again. Bottles with their caps on are full of air, so they float and keep everything dry.',
  unique: ['Add a rudder from a piece of card at the back and see if you can make it turn.', 'Race a 2-bottle boat against a 4-bottle boat. Which is faster?', 'Make a paper flag with your name and a captain made from a bottle cap.'],
  show: '"My boat floats because the closed bottles are full of air. The motor turns the propeller, which pushes air backwards, so the boat moves forwards. Airboats in swamps work like this."',
  parts: [
    bot([-2.2, .3, -.8], { r: [0, 0, -90], s: 0, h: 1, f: 0, a: [2.4, .3, 0, 1] }), bot([-2.2, .3, .1], { r: [0, 0, -90], s: 0, h: 1, f: 0, a: [2.4, .3, 0, 1] }), ...motor([1.2, .2, -.6], 0, { axis: 'x', f: 0 }), ...batt([1.2, .1, .5], 0, { f: 0 }), box(1.4, .04, .9, [-1, .02, 1.2], CB, { s: 0, h: 1, f: 0 }),
    lab('2 bottles', [-1, 1, -.35], 0), lab('motor', [1.2, .6, -.6], 0), lab('batteries', [1.2, .5, .5], 0), lab('cardboard', [-1, .3, 1.2], 0),
    { k: 'box', a: [7, .05, 4], p: [0, .3, 0], c: '#4fb3ff', o: .55, s: 6, f: 0 },
    bot([-1.5, .45, -.55], { r: [0, 0, -90], s: 1, g: 'boat' }), bot([-1.5, .45, .55], { r: [0, 0, -90], s: 1, g: 'boat' }),
    box(2.8, .06, 1.7, [0, .93, 0], CB, { s: 2, g: 'boat' }),
    box(.4, .4, .4, [-1.0, 1.16, 0], '#a8805a', { s: 3, g: 'boat' }), ...motor([-1.0, 1.55, 0], 3, { axis: 'x', g: 'boat' }),
    box(.03, 1.0, .16, [0, 0, 0], '#3a8bff', { r: [15, 0, 0], s: 4, g: 'prop' }), box(.03, .16, 1.0, [0, 0, 0], '#3a8bff', { r: [0, 0, 0], s: 4, g: 'prop' }), sph(.07, [0, 0, 0], '#ffffff', { s: 4, g: 'prop' }),
    ...batt([.4, 1.06, 0], 5, { g: 'boat' }), wire([[.1, 1.1, 0], [-.4, 1.3, .05], [-.8, 1.55, .12]], '#e03a3a', 5, { g: 'boat' }), wire([[.7, 1.1, 0], [-.3, 1.3, -.1], [-.8, 1.55, -.12]], '#222', 5, { g: 'boat' }),
    { k: 'star', a: [.15], p: [.9, 1.5, 0], c: '#ffd23b', s: 5, g: 'boat', f: 0 }, cyl(.02, .6, [.9, 1.25, 0], '#8a5a3a', { s: 5, g: 'boat', f: 0 }),
    { k: 'sph', a: [.01], p: [-1.6, 1.55, 0], s: 6, g: 'boat', f: 0, an: { t: 'drops', path: [[-1.2, 0, 0]], rel: true, spread: [0, .6, .6], c: '#ffffff', every: .05, dur: .5, size: .03 } }],
  groups: { boat: { p: [-.8, 0, 0], an: { t: 'move', d: [2.2, 0, 0], per: 3, at: 6 } }, prop: { g: 'boat', p: [-1.38, 1.55, 0], an: { t: 'spin', ax: 'x', v: 8, at: 6 } } },
  view: [35, 22] });

// 24 --------------------------------------------------------------
add({ id: 'wind-turbine-led', title: 'Wind Turbine Light', emoji: '💨', cat: 'tech', lvl: 3, time: '45 min', blurb: 'Make electricity from wind and light up an LED!',
  need: [['⚙️', 'A small toy motor (it works as a generator)'], ['💡', 'A red LED bulb'], ['🧴', 'A plastic bottle or stiff card for blades'], ['🧻', 'A long cardboard tube'], ['📦', 'A small box for the base'], ['🌬️', 'A table fan or hair dryer on the cool setting']],
  safety: 'An adult cuts the blades from the bottle. Use the hair dryer only on cool, held by an adult.',
  steps: [
    { t: 'Collect a toy motor, a red LED, a bottle or card, a long tube and a small box.' },
    { t: 'Glue the long tube on the box to make a tall tower.' },
    { t: 'Ask an adult to fix the motor on top, with the shaft pointing forward.', adult: true },
    { t: 'Cut three long blades from a bottle or card, twist them a little, and fix them on a bottle cap on the shaft.', adult: true },
    { t: 'Run the motor wires down the tower and join them to the two legs of the LED.', tip: 'If it does not light later, swap the LED legs. A red LED needs the least electricity.' },
    { t: 'Point a table fan at the blades. When they spin fast, the LED glows. You made electricity from wind!' }],
  why: 'A motor and a generator are the same machine working backwards. When the wind spins the shaft, magnets inside move past coils of wire and make a small amount of electricity, enough to light an LED. Real wind turbines are giant generators.',
  unique: ['Test 2, 3 and 4 blades. Which makes the LED glow brightest?', 'Use a cut bottle for curved blades and card for flat ones. Which spins faster?', 'Make a wind farm of three towers, like the ones in Tamil Nadu and Gujarat.'],
  show: '"My turbine changes wind energy into electricity. The spinning blades turn a little generator, and the electricity lights the LED. Wind energy is clean and never runs out."',
  parts: [
    ...motor([-1.4, .2, .5], 0, { axis: 'x', f: 0 }), sph(.09, [-.3, .1, .8], '#ff3b3b', { s: 0, h: 1, f: 0 }), bot([.9, 0, -.6], { a: [2.2, .33, 0, 1], s: 0, h: 1, f: 0 }), cyl(.15, 2, [-.6, .15, -.9], '#d9b48a', { r: [0, 0, 90], s: 0, h: 1, f: 0 }),
    lab('toy motor', [-1.4, .6, .5], 0), lab('red LED', [-.3, .4, .8], 0), lab('bottle', [.9, 2.5, -.6], 0), lab('long tube', [-.6, .5, -.9], 0),
    box(1.6, .25, 1.2, [0, .125, 0], CB, { s: 1 }), cyl(.14, 2.6, [0, 1.55, -.2], '#d9b48a', { s: 1 }),
    ...motor([0, 2.95, -.1], 2), box(.03, .5, .6, [0, 3.0, -.6], '#ffffff', { s: 2 }),
    cyl(.14, .1, [0, 0, 0], '#2f80ed', { r: [90, 0, 0], s: 3, g: 'tb' }), ...[0, 120, 240].map(a => box(.24, 1.3, .03, [S(a, .72), C(a, .72), 0], '#f4f8ff', { r: [0, 22, -a], s: 3, g: 'tb' })),
    sph(.09, [.45, .34, .35], '#ff3b3b', { s: 4, an: { t: 'pulse', c: '#ff2020', at: 5, v: 2 } }), { k: 'sph', a: [.25], p: [.45, .34, .35], c: '#ff8080', o: .25, s: 5, f: 0, an: { t: 'pulse', c: '#ff3030', s: .4, v: 2 } },
    wire([[-.05, 2.8, -.25], [-.05, 1.0, -.1], [.35, .28, .3]], '#e03a3a', 4), wire([[.05, 2.8, -.25], [.05, 1.0, -.1], [.55, .28, .3]], '#222', 4),
    { k: 'sph', a: [.01], p: [0, 2.95, 3], s: 5, f: 0, an: { t: 'drops', to: [0, 2.95, .4], spread: [1.6, 1.6, 0], c: '#ffffff', every: .05, dur: .7, size: .03 } }],
  groups: { tb: { p: [0, 2.95, .32], an: { t: 'spin', ax: 'z', v: 4, at: 5 } } },
  view: [30, 12] });

// 25 --------------------------------------------------------------
add({ id: 'rain-alarm', title: 'Rain Alarm', emoji: '🌦️', cat: 'tech', lvl: 3, time: '30 min', blurb: 'A buzzer that rings when it starts to rain, so you can bring the clothes in!',
  need: [['🪵', 'A wooden clothes peg'], ['🪩', 'Aluminium foil'], ['🍬', 'A sugar cube (or a thick wad of tissue paper)'], ['🔔', 'A small buzzer'], ['🔋', '2 AA batteries in a holder'], ['🧵', 'Wires'], ['📦', 'A piece of cardboard']],
  safety: 'Use AA batteries only. Keep the battery and buzzer under a small roof so they stay dry; only the peg sits in the rain.',
  steps: [
    { t: 'Collect a clothes peg, foil, a sugar cube, a buzzer, two batteries, wires and cardboard.' },
    { t: 'Glue the clothes peg onto a piece of cardboard.' },
    { t: 'Wrap foil around the tips of both jaws of the peg. Join a wire to each foil tip.' },
    { t: 'Push a sugar cube between the jaws, so the foil tips cannot touch.' },
    { t: 'Join the wires: battery to one foil tip, the other foil tip to the buzzer, and the buzzer back to the battery.' },
    { t: 'Put it outside. When rain falls, the sugar melts, the peg snaps shut, and the buzzer beeps: "It is raining!"' }],
  why: 'The peg is a switch. The sugar keeps the two foil tips apart, so the circuit has a gap. Rain melts the sugar, the spring of the peg closes the jaws, the foil tips touch, and electricity flows to the buzzer.',
  unique: ['Make it a flood alarm: put it near the floor of a balcony, where water collects first.', 'Try different spacers: sugar, salt, tissue paper. Which works fastest?', 'Use an LED instead of a buzzer for a silent night-time alarm.'],
  show: '"My rain alarm is a switch turned on by water. Rain melts the sugar cube, the peg closes, the circuit is complete and the buzzer rings. Farmers and families can use alarms like this to protect crops and clothes."',
  parts: [
    box(1.2, .14, .2, [-1.4, .07, .6], '#d8b080', { s: 0, h: 1, f: 0 }), box(.25, .25, .25, [-.4, .125, .8], '#ffffff', { s: 0, h: 1, f: 0 }), ...buzzer([.6, .07, .8], 0, { h: 1, f: 0 }), ...batt([1.6, .1, .3], 0, { f: 0 }), cyl(.15, .8, [.2, .15, -.7], FOIL, { r: [0, 0, 90], metal: .7, s: 0, h: 1, f: 0 }),
    lab('peg', [-1.4, .4, .6], 0), lab('sugar cube', [-.4, .5, .8], 0), lab('buzzer', [.6, .45, .8], 0), lab('batteries', [1.6, .5, .3], 0), lab('foil', [.2, .5, -.7], 0),
    box(3, .06, 1.8, [0, .03, 0], CB, { s: 1 }),
    box(1.4, .12, .24, [-.5, .12, 0], '#d8b080', { s: 2 }), { k: 'box', a: [1.4, .12, .24], p: [.7, 0, 0], c: '#e0bc8c', s: 2, g: 'jaw' }, { k: 'torus', a: [.12, .03], p: [-.95, .25, 0], r: [0, 90, 0], c: '#888', s: 2, f: 0 },
    box(.25, .14, .26, [.08, .13, 0], FOIL, { metal: .8, s: 3, f: 0 }), { k: 'box', a: [.25, .14, .26], p: [1.28, 0, 0], c: FOIL, metal: .8, s: 3, g: 'jaw', f: 0 },
    box(.24, .24, .24, [0, .34, 0], '#ffffff', { s: 4, h: 6 }), lab('sugar', [0, .7, 0], 4),
    ...batt([1.2, .16, .55], 5), ...buzzer([1.2, .13, -.5], 5), wire([[-.02, .14, .1], [.4, .1, .5], [.85, .16, .55]], '#e03a3a', 5), wire([[.1, .4, -.1], [.6, .2, -.5], [1.05, .14, -.5]], '#222', 5), wire([[1.4, .14, -.4], [1.55, .14, .4]], '#222', 5),
    ...[-1, -.3, .4].map(x => sph(.4, [x, 2.8, 0], '#c8d0dc', { s: 6, f: 0, nofit: true })),
    { k: 'sph', a: [.01], p: [-.3, 2.5, 0], s: 6, f: 0, an: { t: 'drops', to: [-.3, .2, 0], spread: [1.6, 0, 1], every: .06, dur: .6 } },
    { k: 'label', text: '🔔 BEEP BEEP!', bg: '#fff3b0', p: [1.2, 1, -.5], s: 6, f: 0, size: .3, an: { t: 'bob', amp: .1, v: 2 } }],
  groups: { jaw: { p: [-1.2, .3, 0], r: [0, 0, 12], an: { t: 'rise', dur: .1, at: 6, d: [0, 0, 0] } } },
  view: [25, 30] });
// at Try it the peg is shut, so the jaw group sits level
PROJ[PROJ.length - 1].groups.jaw.an = { t: 'swing', ax: 'z', deg: -12, per: 2.4, at: 6 };

// 26 --------------------------------------------------------------
add({ id: 'tank-overflow-alarm', title: 'Water Tank Overflow Alarm', emoji: '🚰', cat: 'green', lvl: 3, time: '40 min', blurb: 'A float switch that beeps when the tank is full: no more overflowing water!',
  need: [['🧴', '1 big plastic bottle (the tank)'], ['⚪', 'A round piece of thermocol (the float)'], ['🥢', 'A straw or skewer (the guide)'], ['🪩', 'Aluminium foil'], ['🗂️', 'A strip of stiff card'], ['🔔', 'A buzzer'], ['🔋', '2 AA batteries in a holder'], ['🧵', 'Wires']],
  safety: 'An adult cuts the bottle and makes the hole in the thermocol. Keep the batteries and buzzer outside the tank, where they stay dry.',
  steps: [
    { t: 'Collect a bottle, a piece of thermocol, a straw, foil, card, a buzzer, batteries and wires.' },
    { t: 'Ask an adult to cut the top off the bottle. This is your water tank.', adult: true },
    { t: 'Make a lid from a strip of card. Stick two foil strips under it with a small gap between them.' },
    { t: 'Stand the straw in the middle as a guide. Slide on a round thermocol float with foil on top.', adult: true },
    { t: 'Join the wires: battery to one foil strip, the other strip to the buzzer, and the buzzer back to the battery.' },
    { t: 'Fill the tank slowly. When it is nearly full, the float lifts its foil up to touch both strips, and the buzzer beeps: "Turn off the tap!"' }],
  why: 'Thermocol is lighter than water, so the float rises as the tank fills. When the foil on the float touches both strips, it closes the gap in the circuit and the buzzer sounds. Many overhead tanks overflow every day, and an alarm like this saves a lot of water.',
  unique: ['Add a second, lower float with a green LED that lights when the tank is half full.', 'Draw level marks on the bottle: empty, half, full.', 'Find out how much water your home tank holds, and how long it takes to fill.'],
  show: '"Every day, lots of water is wasted when tanks overflow. My alarm uses a float switch: when the water is high, the float closes the circuit and the buzzer tells us to switch off the pump."',
  parts: [
    bot([-1.6, 0, 0], { s: 0, h: 1, f: 0 }), cyl(.3, .2, [-.3, .1, .8], '#ffffff', { s: 0, h: 1, f: 0 }), cyl(.03, 1.8, [.3, .03, -.8], '#ff8fb8', { r: [0, 0, 90], s: 0, h: 1, f: 0 }), ...buzzer([.8, .07, .7], 0, { h: 1, f: 0 }), ...batt([1.7, .1, 0], 0, { f: 0 }),
    lab('bottle', [-1.6, 3.4, 0], 0), lab('thermocol float', [-.3, .5, .8], 0), lab('straw', [.3, .3, -.8], 0), lab('buzzer', [.8, .45, .7], 0), lab('batteries', [1.7, .5, 0], 0),
    bot([0, 0, 0], { s: 1, h: 2 }), cutRing(2.25, .47, 1),
    bot([0, 0, 0], { a: [3, .45, 0, .75], cap: false, s: 2 }),
    box(1.3, .05, .4, [0, 2.3, 0], CB, { s: 3, f: [0, 1, 0] }), box(.2, .02, .3, [-.13, 2.265, 0], FOIL, { metal: .8, s: 3, f: [0, 1, 0] }), box(.2, .02, .3, [.13, 2.265, 0], FOIL, { metal: .8, s: 3, f: [0, 1, 0] }),
    cyl(.025, 2.25, [0, 1.13, 0], '#ff8fb8', { s: 4 }),
    cyl(.3, .2, [0, 0, 0], '#ffffff', { s: 4, g: 'float' }), cyl(.28, .02, [0, .11, 0], FOIL, { metal: .8, s: 4, g: 'float', f: 0 }),
    ...batt([1.4, .1, .5], 5), ...buzzer([1.4, .07, -.5], 5), wire([[-.2, 2.3, 0], [-.6, 2.5, .2], [.9, .5, .6], [1.1, .15, .5]], '#e03a3a', 5), wire([[.2, 2.3, 0], [.7, 2.4, -.2], [1.3, .2, -.4]], '#222', 5), wire([[1.55, .12, -.4], [1.7, .12, .4]], '#222', 5),
    { k: 'cyl', a: [.42, .42, 1.95], p: [0, 1.0, 0], c: '#4fb3ff', o: .5, s: 6, f: 0, an: { t: 'grow', ax: 'y', h: 1.95, dur: 4.5 } },
    tube([[-1.6, 3.2, 0], [-.3, 3.2, 0], [-.2, 2.9, 0]], '#9aa0aa', { s: 6, w: .07, f: 0 }), { k: 'sph', a: [.01], p: [-.2, 2.85, 0], s: 6, f: 0, an: { t: 'drops', to: [-.2, .8, 0], every: .06, dur: .5 } },
    { k: 'label', text: '🔔 Tank full!', bg: '#fff3b0', p: [1.4, 1.2, -.5], s: 6, f: 0, size: .3, an: { t: 'bob', amp: .1, v: 2 } }],
  groups: { float: { p: [0, .12, 0], an: { t: 'rise', d: [0, 1.93, 0], dur: 4.5, at: 6 } } },
  view: [25, 18] });

// 27 --------------------------------------------------------------
const WIRE = [[-1.35, .15, 0], [-1.35, 1.25, 0], [-1, 1.45, 0], [-.6, 1.15, 0], [-.2, 1.45, 0], [.2, 1.15, 0], [.6, 1.45, 0], [1, 1.2, 0], [1.35, 1.3, 0], [1.35, .15, 0]];
add({ id: 'steady-hand-game', title: 'Steady Hand Buzzer Game', emoji: '🎯', cat: 'tech', lvl: 3, time: '40 min', blurb: 'Guide the loop along the wiggly wire without touching it. BZZZ!',
  need: [['🪝', 'An old wire coat hanger'], ['🔔', 'A buzzer'], ['🔋', '2 AA batteries in a holder'], ['🧵', 'Wires'], ['📦', 'A shoebox'], ['🩹', 'Tape']],
  safety: 'An adult straightens and bends the coat hanger and tapes over the sharp ends. Use AA batteries only.',
  steps: [
    { t: 'Collect a coat hanger, a buzzer, two batteries, wires, a shoebox and tape.' },
    { t: 'Turn the shoebox upside down. This is the base.' },
    { t: 'Ask an adult to bend the coat hanger into a wiggly path and push both ends into the box.', adult: true },
    { t: 'Make a small loop from another piece of wire and put it around the path. Tape a handle on it.', adult: true },
    { t: 'Join the wires: battery to the wiggly path, the loop to the buzzer, and the buzzer back to the battery.' },
    { t: 'Move the loop from one end to the other without touching the wire. If you touch it, BZZZ! Try again!' }],
  why: 'The wiggly path and the loop are two parts of a circuit with a gap between them. If the loop touches the path, the gap closes, electricity flows and the buzzer sounds. A steady hand keeps the circuit open.',
  unique: ['Make an easy path and a super-hard path, and time each other with a stopwatch.', 'Add a small LED that lights at the same time as the buzzer.', 'Decorate the box as a jungle, a river or a race track.'],
  show: '"My game is an open circuit. When the loop touches the wire, the circuit closes and the buzzer sounds. It tests how steady your hand is, just like surgeons and engineers need."',
  parts: [
    tube([[-1.5, .03, .6], [-.5, .03, .8], [.4, .03, .5], [1.2, .03, .7]], '#b8c0cc', { s: 0, h: 1, f: 0, w: .03 }), ...buzzer([-1.2, .07, -.5], 0, { h: 1, f: 0 }), ...batt([0, .1, -.4], 0, { f: 0 }), box(1.2, .5, .8, [1.4, .25, -.5], CB, { s: 0, h: 1, f: 0 }),
    lab('coat hanger', [0, .3, .7], 0), lab('buzzer', [-1.2, .45, -.5], 0), lab('batteries', [0, .5, -.4], 0), lab('shoebox', [1.4, .8, -.5], 0),
    box(3.2, .3, 1.2, [0, .15, 0], '#3a8bff', { s: 1 }),
    tube(WIRE, '#c0c8d4', { s: 2, w: .03, metal: .7 }), box(.2, .04, .2, [-1.35, .32, 0], '#2fc76a', { s: 2, f: 0 }), box(.2, .04, .2, [1.35, .32, 0], '#e03a3a', { s: 2, f: 0 }),
    { k: 'torus', a: [.2, .025], p: [0, 0, 0], r: [0, 90, 0], c: '#ffd23b', metal: .5, s: 3, g: 'wand' }, cyl(.05, .7, [0, -.35, .35], '#e03a3a', { r: [-45, 0, 0], s: 3, g: 'wand' }),
    ...batt([.6, .4, .45], 4), ...buzzer([-.6, .37, .45], 4), wire([[.3, .4, .45], [-.2, .4, .3], [-1.3, .35, .1]], '#e03a3a', 4), wire([[-.45, .42, .45], [-.2, .8, .6], [-1.1, .9, .7]], '#222', 4), wire([[-.75, .4, .45], [.9, .45, .55]], '#222', 4),
    { k: 'label', text: 'BZZZ! Try again!', bg: '#ffe3e3', p: [-.6, 1.1, .5], s: 5, f: 0, size: .26, an: { t: 'pulse', c: '#ff3b5c' } }],
  groups: { wand: { p: [-1.1, 1.32, 0], an: { t: 'slide', d: [2.2, 0, 0], per: 5, at: 5 } } },
  view: [10, 20] });

// 28 --------------------------------------------------------------
const pot = (x, s) => [{ k: 'cyl', a: [.35, .26, .7], p: [x, .35, .6], c: '#c8603a', s }, cyl(.33, .04, [x, .68, .6], '#6b4a2b', { s, f: 0 }), ...plant(x, .68, .6, s, .7)];
add({ id: 'drip-irrigation', title: 'Automatic Drip Watering', emoji: '💧', cat: 'green', lvl: 2, time: '40 min', blurb: 'A bottle tank that waters your plants drop by drop, all by itself.',
  need: [['🧴', '1 big plastic bottle with cap'], ['🩺', 'An old drip pipe with its roller clamp (from a used saline set, washed)'], ['🪴', '3 potted plants'], ['🧱', 'Bricks or a stool for a stand'], ['🩹', 'Tape']],
  safety: 'An adult makes the holes and fits the pipe. Never use the needle end of a drip set: an adult cuts it off and throws it away safely.',
  steps: [
    { t: 'Collect a big bottle, an old drip pipe with its roller clamp, three potted plants and some bricks.' },
    { t: 'Put three potted plants in a row.' },
    { t: 'Make a high stand with bricks or a stool next to the pots. The higher the tank, the better the water flows.' },
    { t: 'Fill the bottle with water. Ask an adult to make a hole in the cap and fit the end of the drip pipe tightly.', adult: true },
    { t: 'Turn the bottle upside down on the stand. Lay the pipe along the pots and tie a knot at its end.' },
    { t: 'Ask an adult to poke a tiny hole in the pipe above each pot.', adult: true },
    { t: 'Turn the roller clamp to set the speed: about one drop every few seconds.' },
    { t: 'Now water drips slowly onto every plant, all by itself, even while you are at school!' }],
  why: 'Gravity pulls the water down the pipe, and the tiny holes let out only a few drops at a time, right at the roots. Very little water is lost to the sun and wind, so drip irrigation saves a lot of water. Farmers all over India use it.',
  unique: ['Add a fourth pot and see if the last plant still gets enough water.', 'Time how long one full bottle lasts. Change the clamp and time it again.', 'Use a big 5-litre can for a whole balcony garden.'],
  show: '"My watering system uses gravity, not electricity. Water drips slowly at the roots, so no water is wasted. Farmers use drip irrigation to grow more crops with less water."',
  parts: [
    bot([-1.4, 0, -.6], { s: 0, h: 1, f: 0 }), tube([[-.2, .03, -.8], [.4, .03, -.3], [1, .03, -.8], [1.6, .03, -.4]], '#d8eef8', { s: 0, h: 1, f: 0, w: .04 }), box(.3, .15, .2, [.6, .08, .4], '#3a8bff', { s: 0, h: 1, f: 0 }), ...[[1.4, .6], [1.9, .6]].map(([x, z]) => ({ k: 'cyl', a: [.3, .22, .55], p: [x, .28, z], c: '#c8603a', s: 0, h: 1, f: 0 })),
    lab('big bottle', [-1.4, 3.4, -.6], 0), lab('drip pipe', [.7, .3, -.6], 0), lab('roller clamp', [.6, .45, .4], 0), lab('pots', [1.65, .8, .6], 0),
    ...pot(-.3, 1), ...pot(.8, 1), ...pot(1.9, 1),
    box(.9, 2.2, .9, [-1.8, 1.1, -.2], '#b0603a', { s: 2 }), ...[.55, 1.1, 1.65].map(y => box(.92, .03, .92, [-1.8, y, -.2], '#e8d0b0', { s: 2, f: 0 })),
    bot([-1.8, 5.25, -.2], { r: [180, 0, 0], s: 4, f: [0, 1.5, 0] }), { k: 'cyl', a: [.42, .42, 1.3], p: [-1.8, 3.9, -.2], c: '#4fb3ff', o: .45, s: 4, f: [0, 1.5, 0] },
    tube([[-1.8, 2.15, -.2], [-1.6, 1.6, .2], [-1, 1.0, .6], [-.3, 1.0, .6], [.8, 1.0, .6], [2.1, 1.0, .6], [2.25, .95, .6]], '#d8eef8', { s: 5, w: .045, f: 0 }), sph(.07, [2.28, .95, .6], '#d8eef8', { s: 5, f: 0 }),
    hole([-.3, 1.0, .6], 6), hole([.8, 1.0, .6], 6), hole([1.9, 1.0, .6], 6),
    box(.25, .14, .16, [-1.35, 1.35, .38], '#3a8bff', { r: [0, 0, -45], s: 7 }), cyl(.06, .16, [-1.35, 1.38, .38], '#ffffff', { r: [90, 0, 0], s: 7, f: 0 }),
    ...[-.3, .8, 1.9].map(x => ({ k: 'sph', a: [.01], p: [x, .97, .6], s: 8, f: 0, an: { t: 'drops', to: [x, .7, .6], every: .7, dur: .4, size: .05 } })),
    lab('drip... drip...', [.8, 1.6, .6], 8, { h: 99, size: .26 })],
  view: [30, 15] });

// 29 --------------------------------------------------------------
add({ id: 'solar-water-heater', title: 'Solar Water Heater', emoji: '🌞', cat: 'green', lvl: 3, time: '30 min + 2 hours', blurb: 'Heat water with sunshine, just like the heaters on Indian rooftops.',
  need: [['📦', 'A shoebox without its lid'], ['🪩', 'Aluminium foil'], ['🧴', '3 small bottles of the same size'], ['⚫', 'Black paint'], ['🎞️', 'Plastic wrap'], ['💧', 'Water']],
  safety: 'Do not drink the water. Feel the bottles with your hand: they get warm, not dangerously hot.',
  steps: [
    { t: 'Collect a shoebox, foil, three small bottles, black paint and plastic wrap.' },
    { t: 'Take the shoebox without its lid.' },
    { t: 'Line the inside of the box with foil, shiny side up.' },
    { t: 'Paint two bottles black. Fill all three bottles with water and close them.' },
    { t: 'Lay the two black bottles in the box. Keep the clear bottle outside.' },
    { t: 'Cover the box with plastic wrap and tape it tight.' },
    { t: 'Leave it in the sun for 2 hours. Then feel the bottles: the black ones are much warmer than the clear one!' }],
  why: 'Black things absorb sunlight and turn it into heat, while the foil bounces extra light onto the bottles. The plastic cover traps the warm air inside. Solar water heaters on Indian rooftops use black pipes under glass in the same way, saving electricity and gas.',
  unique: ['Put a thermometer in each bottle and make a table of temperatures every 30 minutes.', 'Try a white bottle, a black bottle and a clear bottle. Which wins?', 'Make a box without foil and compare it with your foil box.'],
  show: '"Black absorbs sunlight and turns it into heat. My heater warms water using only the Sun, with no electricity or gas. Many homes in India have solar water heaters on the roof."',
  parts: [
    box(2.4, .7, 1.6, [-1.2, .35, -.6], CB, { s: 0, h: 1, f: 0 }), ...[0, 1, 2].map(i => bot([.6 + i * .5, 0, .6], { a: [1.4, .2, 0, 1], s: 0, h: 1, f: 0 })), cyl(.15, .8, [1.2, .15, -.6], FOIL, { r: [0, 0, 90], metal: .7, s: 0, h: 1, f: 0 }), cyl(.15, .25, [1.9, .125, -.3], '#111', { s: 0, h: 1, f: 0 }),
    lab('shoebox', [-1.2, 1, -.6], 0), lab('3 small bottles', [1.1, 1.8, .6], 0), lab('foil', [1.2, .45, -.6], 0), lab('black paint', [1.9, .5, -.3], 0),
    box(2.4, .05, 1.6, [0, .025, 0], CB, { s: 1 }), box(2.4, .7, .05, [0, .35, .8], CB, { s: 1, f: 0 }), box(2.4, .7, .05, [0, .35, -.8], CB, { s: 1, f: 0 }), box(.05, .7, 1.6, [1.2, .35, 0], CB, { s: 1, f: 0 }), box(.05, .7, 1.6, [-1.2, .35, 0], CB, { s: 1, f: 0 }),
    box(2.3, .01, 1.5, [0, .06, 0], FOIL, { metal: .85, rough: .15, s: 2, f: 0 }), box(2.3, .66, .01, [0, .38, -.77], FOIL, { metal: .85, rough: .15, s: 2, f: 0 }), box(2.3, .66, .01, [0, .38, .77], FOIL, { metal: .85, rough: .15, s: 2, f: 0 }),
    bot([2.1, 0, .9], { a: [1.4, .2, 0, 1], c: '#d8f0ff', s: 3 }), bot([-.4, 2.4, -.8], { a: [1.4, .2, 0, 1], c: '#111111', o: .97, cap: '#111', s: 3, h: 4 }), bot([.4, 2.4, -.8], { a: [1.4, .2, 0, 1], c: '#111111', o: .97, cap: '#111', s: 3, h: 4 }),
    bot([-.7, .28, -.35], { a: [1.4, .2, 0, 1], r: [0, 0, -90], c: '#111111', o: .97, cap: '#111', s: 4 }), bot([-.7, .28, .35], { a: [1.4, .2, 0, 1], r: [0, 0, -90], c: '#111111', o: .97, cap: '#111', s: 4 }),
    box(2.45, .01, 1.65, [0, .72, 0], '#cdefff', { o: .35, s: 5, f: [0, 1, 0] }),
    sunP([0, 4.2, 3.6], 6), { k: 'sph', a: [.01], p: [0, 3.9, 3.3], s: 6, f: 0, an: { t: 'drops', to: [0, .4, 0], spread: [1.4, 0, .6], c: '#fff3a0', every: .08, dur: 1.1, size: .05 } },
    ...[-.5, 0, .5].map((x, i) => tube([[x, .8, 0], [x + .08, 1.0, 0], [x - .05, 1.2, 0], [x + .06, 1.4, 0]], '#ffffff', { s: 6, f: 0, w: .02, o: .7, an: { t: 'bob', amp: .08, v: 1 + i * .3 } })),
    lab('Warm water!', [0, 1.7, 0], 6, { h: 99, bg: '#ffe0c0' }), lab('cool', [2.1, 1.7, .9], 6, { h: 99, bg: '#d6ecff', size: .24 })],
  view: [30, 30] });

// 30 --------------------------------------------------------------
const swheel = (x, z, s) => [cyl(.28, .12, [x, .28, z], '#2a2a2e', { r: [90, 0, 0], s, g: 'scar' }), box(.4, .13, .07, [x, .28, z], '#ffd23b', { r: [90, 0, 0], s, g: 'scar', f: 0, an: { t: 'spin', ax: 'y', v: -3, at: 6 } })];
add({ id: 'solar-car', title: 'Solar Powered Car', emoji: '🚙', cat: 'tech', lvl: 3, time: '50 min', blurb: 'A car that drives itself using only sunshine!',
  need: [['☀️', 'A small toy solar panel (about 3 to 6 volts)'], ['⚙️', 'A small toy motor'], ['📦', 'Cardboard'], ['🔵', '4 bottle caps'], ['🥤', '2 straws and 2 skewers'], ['🪢', 'A rubber band']],
  safety: 'An adult makes holes in the caps and cuts the sharp points off the skewers.',
  steps: [
    { t: 'Collect a small solar panel, a toy motor, cardboard, four bottle caps, straws, skewers and a rubber band.' },
    { t: 'Cut a rectangle of cardboard for the car body.' },
    { t: 'Tape two straws under the body. Push skewers through them, and ask an adult to fix bottle caps on the ends as wheels.', adult: true },
    { t: 'Glue the motor near the back wheels. Loop a rubber band from the motor shaft around the back axle.' },
    { t: 'Fix the solar panel on top with two short sticks.' },
    { t: 'Join the solar panel wires to the motor wires.' },
    { t: 'Take it outside into bright sunshine. The panel makes electricity and your car drives itself!' }],
  why: 'A solar panel turns sunlight straight into electricity. The electricity spins the motor, and the rubber band passes the turning to the wheels. No petrol and no smoke, just sunshine.',
  unique: ['Race it in full sun and in the shade. What happens to the speed?', 'Tilt the panel to face the Sun. Does the car go faster?', 'Give it a body like a bus or an auto-rickshaw, and name it after a solar project.'],
  show: '"My car runs on sunlight. The solar panel makes electricity, which turns the motor and the wheels. Solar power is clean energy, and India is building some of the world\'s biggest solar parks."',
  parts: [
    ...[0].flatMap(() => solar([-1.3, .03, .5], 0).map(x => Object.assign(x, { h: 1, f: 0 }))), ...motor([.4, .2, .6], 0, { axis: 'x', f: 0 }), box(1.2, .04, .7, [1.4, .02, -.5], CB, { s: 0, h: 1, f: 0 }), ...[0, 1, 2, 3].map(i => cyl(.18, .1, [-1.4 + i * .4, .05, -.7], '#2a2a2e', { s: 0, h: 1, f: 0 })), { k: 'torus', a: [.2, .025], p: [1.6, .03, .5], r: [90, 0, 0], c: '#c8a060', s: 0, h: 1, f: 0 },
    lab('solar panel', [-1.3, .4, .5], 0), lab('motor', [.4, .6, .6], 0), lab('cardboard', [1.4, .3, -.5], 0), lab('4 caps', [-.8, .4, -.7], 0), lab('rubber band', [1.6, .35, .5], 0),
    box(2, .06, 1, [0, .44, 0], CB, { s: 1, g: 'scar' }),
    cyl(.05, 1, [.7, .36, 0], '#ff8fb8', { r: [90, 0, 0], s: 2, g: 'scar' }), cyl(.05, 1, [-.7, .36, 0], '#ff8fb8', { r: [90, 0, 0], s: 2, g: 'scar' }), cyl(.02, 1.4, [.7, .28, 0], '#d8b080', { r: [90, 0, 0], s: 2, g: 'scar' }), cyl(.02, 1.4, [-.7, .28, 0], '#d8b080', { r: [90, 0, 0], s: 2, g: 'scar' }),
    ...swheel(.7, .62, 2), ...swheel(.7, -.62, 2), ...swheel(-.7, .62, 2), ...swheel(-.7, -.62, 2),
    ...motor([-.35, .6, .25], 3, { axis: 'x', g: 'scar' }), { k: 'torus', a: [.17, .02], sc: [1, 1.5, 1], p: [-.65, .44, .3], c: '#c8a060', s: 3, g: 'scar', f: 0 },
    cyl(.03, .5, [.6, .7, 0], '#a0703a', { s: 5, g: 'scar' }), cyl(.03, .5, [-.6, .7, 0], '#a0703a', { s: 5, g: 'scar' }),
    ...solar([0, .97, 0], 4, { g: 'scar' }),
    wire([[-.3, .95, .3], [-.3, .75, .3], [-.2, .62, .3]], '#e03a3a', 5, { g: 'scar' }), wire([[-.2, .95, .35], [-.1, .75, .35], [-.12, .62, .4]], '#222', 5, { g: 'scar' }),
    sunP([1, 4.2, -2.5], 6), { k: 'sph', a: [.01], p: [.8, 3.9, -2.2], s: 6, f: 0, an: { t: 'drops', to: [-.2, 1.1, 0], spread: [1.2, 0, .8], c: '#fff3a0', every: .08, dur: 1, size: .05 } }],
  groups: { scar: { p: [-.9, 0, 0], an: { t: 'move', d: [1.8, 0, 0], per: 3.5, at: 6 } } },
  view: [35, 25] });
})();
