'use strict';
/* =============================================================================
   Zizzy — the world of level 5, "The Radio Club": five rooms where radio
   amateurs (hams) show what they do, for players of about 7:
     club room   on the radio only one talks at a time: say 'over' when you finish
     garden      a fox hunt: a tiny hidden transmitter, found by its beeps
     workshop    soldering: melted solder joins the wires of a radio kit
     roof        a beam antenna works like a torch: point it at your friend
     star deck   the space station flies over: talk to the astronauts
   The club stands on a grid of its own: the club room and the garden at the
   bottom, the workshop and the roof above, the star deck on top.
   Same tile rules as level 1 (see world.js).
   ============================================================================= */
(function (root) {
  const { COLS, ROWS, TILE, TOP, DOOR } = root.ZIZZY_WORLD;
  const { room, doorLeft, doorRight } = root.ZIZZY_ROOM;

  const rooms = [
    room({ id: 0, name: 'THE CLUB ROOM', gx: 0, gy: 2,
      theme: { wall: 'boards', ink: 'y', block: 'r', plank: 'Y', ladder: 'W', pipe: 'c' } }, fill => {
      doorRight(fill);
      fill(4, 0, 5, 19, 'H');                 // ladder up to the workshop
      fill(22, 16, 27, 16, '=');              // a shelf (the solder lies on it)
    }),
    room({ id: 1, name: 'THE GARDEN', gx: 1, gy: 2,
      theme: { wall: 'stone', ink: 'g', block: 'y', plank: 'y', ladder: 'W', pipe: 'c' } }, fill => {
      doorLeft(fill);
      fill(3, 16, 8, 16, '=');                // the apple tree: a low branch
      fill(7, 12, 12, 12, '=');               // and a high one (a spark)
    }),
    room({ id: 2, name: 'THE WORKSHOP', gx: 0, gy: 1,
      theme: { wall: 'bricks', ink: 'r', block: 'y', plank: 'Y', ladder: 'W', pipe: 'c' } }, fill => {
      doorRight(fill);
      fill(4, 20, 5, 21, 'H');                // ladder down to the club room
      fill(9, 3, 30, 3, 'p');                 // a cable along the ceiling
    }),
    room({ id: 3, name: 'THE ROOF', gx: 1, gy: 1,
      theme: { wall: 'blocks', ink: 'b', block: 'y', plank: 'Y', ladder: 'W', pipe: 'c' } }, fill => {
      doorLeft(fill);
      fill(26, 0, 27, 19, 'H');               // ladder up to the star deck
    }),
    room({ id: 4, name: 'THE STAR DECK', gx: 1, gy: 0,
      theme: { wall: 'panels', ink: 'm', block: 'y', plank: 'Y', ladder: 'W', pipe: 'c' } }, fill => {
      fill(26, 20, 27, 21, 'H');              // ladder up from the roof
    })
  ];

  // Sparks: `given` = handed over by a puzzle
  const sparks = [
    { id: 'over', room: 0, given: true },
    { id: 'tree', room: 1, x: 84, y: 100 },
    { id: 'fox', room: 1, given: true },
    { id: 'kit', room: 2, given: true },
    { id: 'beam', room: 3, given: true }
  ];

  const items = [
    { id: 'solder', room: 0, x: 196, y: 144 }     // on the club room's shelf
  ];

  const level5 = { COLS, ROWS, TILE, TOP, DOOR, rooms, sparks, items, start: { room: 0, x: 96, y: 176 } };
  (root.ZIZZY_WORLDS = root.ZIZZY_WORLDS || []).push(level5);
})(typeof window !== 'undefined' ? window : globalThis);
