# Poker tournament clock

A simple, offline-capable poker tournament clock for Mac, Windows and phones.

Open it at **https://pokerur.kjaer-jensen.dk**, then add it to the Dock (Safari: File → Add to Dock) or the home screen.

- Blind levels and breaks with sound and spoken announcements (English or Danish); "Shuffle up and deal!" when the tournament starts
- Players, entries, optional rebuys and add-ons, optional antes
- Prize pool, automatic or custom payouts, average stack
- Menu in two groups like a tournament manager: Setup (Tournament, Players, Chips, Blinds) and During play (Prizes), shown as a sidebar on big screens
- Chip set with colours and values; the starting stack can be added up from the chips, and the chips show on the clock
- Editable blind structure and a structure generator
- Each tournament has its own clock, so several can run at once; everyone invited sees and controls all of them (Firebase Realtime Database). Saved chip sets, blind structures and tournaments are shared by all clocks
- Works offline after the first visit; changes sync when the connection is back

Setup files: `firebase-config.js` (web config) and `database.rules.json` (paste into Realtime Database → Rules).
