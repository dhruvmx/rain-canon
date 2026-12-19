# Rain Canon
An image is a performance instruction. Read the city from left to right, one roof per beat. A dash is a rest. Levels 1 through 10 span C4 D4 E4 G4 A4 C5 D5 E5 G5 A5. A second player follows the first one octave lower after the printed delay. The skyline can be edited without listening, and a listener can reconstruct the visual rhythm from the beats.

Open index.html beside model.js. Change the seed, draw on the city or use the 24 keyboard-accessible beat buttons. Playback uses Web Audio oscillators, no samples. The SVG export preserves notes, tempo and delay. No network dependencies.

Run node test.cjs for 800 deterministic score checks. The audio test compares event times and frequencies, not device output.
