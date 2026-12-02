# Zizzy

A flip-screen 8-bit adventure for the browser. Zizzy, a little glowing radio
valve, has rolled out of the grand old wireless and into the cellar of an
abandoned radio station. Find five sparks and climb back up to the attic to
make the radio sing again.

**Play:** [kothf.github.io/zizzy](https://kothf.github.io/zizzy/) ·
also on [aerocat.tech/games](https://aerocat.tech/games/)

![Zizzy grabbing a spark mid-somersault in the Dusty Cellar](screenshot.png)

## The game

**Level 1, the Radio Station.** Five rooms: the Dusty Cellar, the Boiler Room,
the Flooded Tunnel, the Workshop and the Radio Attic. Each one has a puzzle: a
scalding steam leak, a rusted trapdoor, a raft across deep water, a crackling
Tesla coil and a robot called Sprocket who won't let anyone pass. Zizzy can
carry two things at once, so think about what to take where.

**Level 2, the Power Station** — first lessons in electricity for players of
about 7 to 10. The lights have gone out, and every puzzle is one idea:

- *Storeroom:* a motor's wire has a gap. The wooden stick and the rubber duck
  don't close it (insulators); the metal spoon does (a conductor).
- *Dark Hall:* a battery, a bulb and a broken wire. A long copper wire closes
  the loop, the bulb lights, and the same power opens the hatch's electric lock.
- *Generator Room:* run on the dynamo's belt to turn running into electricity
  and charge a battery.
- *Volta's Classroom:* the battery wakes Volta, the teacher robot, who asks four
  questions (conductors, circuits, switches, wet hands). A wrong answer gets an
  explanation and the question again.
- *Roof Substation:* a broken cable sparks over a puddle. Switch the power off
  first, fix the cable wearing rubber gloves, then switch on and light up the town.

**Level 3, the Radio Tower** — first lessons in radio, for the same age. The
town has light again, but the radio tower on the hill is silent:

- *Sound Room:* a drum makes the rice on it jump (sound is a vibration), and a
  loudspeaker has lost its magnet (a coil pushes against a magnet to shake the cone).
- *Crane Yard:* an electromagnet crane, a magnet you switch on and off. It
  won't lift the wooden crate, only the iron block, which becomes a step up to
  the ring magnet on a high ledge.
- *Dot's Radio Room:* Dot the operator robot wants SOS in Morse code. Hold ↓ on
  the key: a tap is a dot, a longer press a dash.
- *Listening Room:* every station has its own frequency. Turn the dial past
  the hiss and a music station to the polar station's call.
- *Antenna Roof:* a thunderstorm. Pass the lightning rod between strikes, raise
  the antenna with the winch (higher reaches farther), plug in the aerial
  cable, and call "CQ" into the microphone.

**Level 4, the Lighthouse** — more electricity, for the same age. A storm at
sea, a little ship lost in the dark, and the lighthouse lamp has gone out:

- *Keeper's Hut:* a dusty solar panel gets no light, so it makes no
  electricity. Wipe it with the duster and the meter jumps.
- *Battery Room:* three batteries in a row, each + to the next one's -. Spot the
  one put in the wrong way round.
- *Fuse Room:* four plugs in one socket, a red-hot wire and a bare wire
  sparking on the floor. Unplug some, then put in a new fuse (a thin wire that
  melts first so the house wires never get too hot).
- *Garland Room:* bulbs in a chain (in series): one broken bulb and the whole
  garland is dark. A spare bulb closes the chain.
- *Lamp Room:* the lens gathers the lamp's light into one beam. Switch it on
  and the ship turns away from the rocks.

**Level 5, the Radio Club** — what radio amateurs (hams) do, for players of
about 7. Tonight the space station flies over the club, and Zizzy wants to call
the astronauts:

- *Club Room:* a poster with Zizzy's call sign, Z1ZZY (a radio name nobody else
  has). On the radio only one talks at a time: wait for "over" before you
  answer.
- *Workshop:* the hot soldering iron melts solder, which joins the last wire of
  a radio kit. The kit becomes a pocket receiver.
- *Garden:* a fox hunt. A tiny transmitter hides under a bush, and the receiver
  beeps faster (and its meter fills) the closer Zizzy gets. The sprinkler is a
  hazard: water and electric things don't mix. An apple tree hides a spark.
- *Roof:* a beam antenna works like a torch. Turn it until it points at the
  lighthouse from level 4, whose keeper answers.
- *Star Deck:* the space station crosses the sky and then goes round the far
  side of the Earth. Radio waves go in straight lines, so call it while it is
  overhead.

The crane, the Morse key and the dial take over the arrow keys while Zizzy
works them (a hint line at the bottom says how; ↓ or ← → steps away).

Stand still by something for a moment and Zizzy looks at it by itself, the
same as USE; a text already read isn't shown again, and machines and switches
still wait for USE.

Wrong tries explain instead of punishing; only the live puddle (level 2), the
lightning (level 3) and the sparking bare wire (level 4) cost a life. The game opens on a start screen where
you choose the level (the one played last is already picked). Finishing a
level leads on to the next, the LEVEL button (key N) switches at any time, and
`?level=2` to `?level=5` in the address skips the start screen.

| | Keyboard | Touch |
|---|---|---|
| Walk | ← → or A D (O P) | ◀ ▶ |
| Jump (somersault while moving) / climb up | ↑ or W (Q) | ▲ |
| Climb down | ↓ or S | ▼ |
| Look at something | stand still by it | — |
| Use / talk / next | Space or Enter | USE |
| Pick up / drop | E (G) | PICK / DROP |
| Choose hand | Tab, 1, 2 | tap a hand |
| Sound on/off | M | SOUND |
| Choose an answer (quiz, start screen) | ← → or ↑ ↓, then Space | tap it |
| Work a machine (crane, dial, Morse key) | ← →, ↓, Space | ◀ ▶ ▼ USE |
| Level 1 / 2 / 3 / 4 | N | LEVEL |
| Language: English / Russian | L | EN / RU |
| Restart | R twice | — |

The game is in English and Russian. The first visit follows the browser's
language and the choice is remembered; `?lang=ru` or `?lang=en` in the address
picks one, e.g. for an embed.

## How it's built

Plain JavaScript and a 256×192 canvas, no libraries and no image files: every
sprite, tile, the font and the music are drawn or synthesised in code.

- **One map per room drives both drawing and collision**, so the scenery you
  see is exactly what Zizzy stands on. Rooms join on a grid; walking or
  climbing between them keeps Zizzy's exact position, and a test checks that
  every doorway lines up with its neighbour at the same floor height.
- **Fixed 50 Hz simulation** with an accumulator, so the game runs at the same
  speed on 60, 120 or 144 Hz displays. Frames are drawn only after the state
  changes; static room scenery is drawn once and cached, text glyphs are
  pre-rendered.
- Tile physics with one-way planks, ladders (including one that continues
  through a trapdoor into the room above), a moving raft that carries Zizzy,
  an 8 px auto-step and mid-air ledge forgiveness.
- The somersault uses pre-rotated sprite frames with nearest-neighbour
  sampling, so it stays pixel-crisp.
- Sound effects and the victory tune come from a small Web Audio "beeper".

## Run it locally

```sh
python3 -m http.server 8080   # then open http://localhost:8080/
```

## Development

```sh
npm ci
npx playwright install chromium
npm test            # world consistency tests + a bot that plays the whole game
npm run package     # dist/zizzy/ and a versioned .tar.gz
```

The end-to-end test drives the game through the same inputs a player uses
(keys held tick by tick): it rides the raft, catches the floating spark, opens
the trapdoor, times the jump past the Tesla coil and wins; then it plays level 2,
trying the insulators before the spoon, running the dynamo and answering one
quiz question wrong first; then level 3, trying the crane on the wooden crate,
keying a wrong Morse dash, stopping on the music station and dodging the
lightning; then level 4, picking the wrong battery, overloading the socket and
timing the dash past the sparking wire; then level 5, answering before "over", hunting the fox past the sprinkler, turning the antenna and waiting for the space station; then it checks deaths, respawning, game over, the
level switch and the 50 Hz timing.

Each level is a world (`js/world.js` to `js/world5.js`: the tile
maps, items and sparks) plus its logic (`js/level1.js` to
`js/level5.js`: puzzles, hazards and scenery as hooks); `js/game.js` is the engine they share.

Pages load their scripts with `?v=dev`; packaging stamps the release version
into every asset URL so browsers and CDNs never mix two versions.

### Releasing

1. Add the changes under a new version in `CHANGELOG.md`.
2. Bump `version` in `package.json`.
3. `git tag vX.Y.Z && git push origin main vX.Y.Z`

The Release workflow tests the source and the packaged build, publishes a
GitHub release with `zizzy-X.Y.Z.tar.gz` and its SHA-256 (byte-for-byte
reproducible), and deploys GitHub Pages. [aerocat.tech](https://aerocat.tech)
embeds released versions only, pinned by version and checksum.

## Credits

Inspired by the flip-screen puzzle adventures of the 8-bit era. All code,
characters, artwork, text and music are original.

## License

[MIT](LICENSE) © Andrey Dumchin
