# Poker tournament clock

A simple, offline-capable poker tournament clock for Mac, Windows and phones.

Open it at **https://pokerur.kjaer-jensen.dk**, then add it to the Dock (Safari: File → Add to Dock) or the home screen.

- Blind levels and breaks with sound and spoken announcements (English or Danish); "Shuffle up and deal!" when the tournament starts
- Players, entries, optional rebuys and add-ons, optional antes
- Prize pool, automatic or custom payouts, average stack
- Menu in two groups like a tournament manager: Setup (Tournament, Players, Chips, Blinds) and During play (Prizes, Stats), shown as a sidebar on big screens
- Chip set with colours and values; the starting stack can be added up from the chips, and the chips show on the clock
- Editable blind structure and a structure generator
- Several clocks at once; share a clock by its 6-character code or link so several people can control it (Firebase Realtime Database)
- Works offline after the first visit; changes sync when the connection is back

Setup files: `firebase-config.js` (web config) and `database.rules.json` (paste into Realtime Database → Rules).
