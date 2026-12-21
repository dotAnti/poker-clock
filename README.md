# Poker tournament clock

A simple, offline-capable poker tournament clock for Mac, Windows and phones.

Open it at **https://pokerur.kjaer-jensen.dk**, then add it to the Dock (Safari: File → Add to Dock) or the home screen.

- Blind levels and breaks with sound and spoken announcements (English or Danish); "Shuffle up and deal!" when the tournament starts
- The dial acts out the evening: one chip per player on the rim (knocked off when someone is out, with undo), a last minute that burns down like a fuse, a chip that flips over with the new blinds, a glass that empties during the break, a soap bubble one place from the money, heads-up, and a gold medal or a photo for the winner. Calm version for people who have asked their device for less motion
- Full screen on a wide screen is a TV layout: the dial on the left, big blinds, chips and prizes on the right, the road with the break times at the bottom, and buttons that fade away until the mouse moves
- Players, entries, optional rebuys and add-ons, optional antes
- Prize pool, automatic or custom payouts, average stack
- Setup is a hand of cards: rules, chips and blinds are saved with the tournament (10, J, Q), players and prizes are for tonight (K, A). A card shows the numbers it holds and lies face down while something is missing; with all five face up it is a royal flush and the tournament can start
- Chip set with colours and values; the starting stack can be added up from the chips, and the chips show on the clock
- Editable blind structure
- Each tournament has its own felt (green, red or blue) on the clock, on all pages and in the lists; a new one gets the colour the others use least
- Each tournament has its own clock, so several can run at once; everyone invited sees and controls all of them (Firebase Realtime Database). Saved chip sets, blind structures and tournaments are shared by all clocks
- Works offline after the first visit; changes sync when the connection is back

Setup files: `firebase-config.js` (web config) and `database.rules.json` (paste into Realtime Database → Rules).
