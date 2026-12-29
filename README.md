# Sum Club

Sum Club is a browser game for practicing addition. Pick one of four answers for
each of ten questions, then see your final score and play another round.

Requires Node.js 22.13 or later. There is no build step, database, or external service.

- `npm start` serves the game at `http://localhost:3000`. Set `PORT` to use a different port.
- `npm ci` installs tooling for local checks (not needed to play or serve the game).
- `npm test` runs the game logic tests.
- `npm run lint` checks the JavaScript.
- `npm run format:check` checks formatting.
