# Musician's Toolkit

A free, open-source, browser-based workspace for musicians, producers, and live sound engineers. Built with HTML, CSS, and JavaScript; no runtime dependencies, accounts or external APIs.

## Tools

- Piano chords: 12 roots, 16 chord qualities, inversions, highlighted keyboard, isolated reference pitches.
- Scales & modes: seven church modes, melodic/harmonic minor, pentatonic, blues and chromatic scales.
- Chord progressions: diatonic triads and seventh chords, common templates, and custom scale degrees.
- Transposition: shift space-separated notes and chord symbols, including slash bass notes.
- BPM & delay: straight, dotted, and triplet values for six note divisions.
- Frequency guide: practical mixing reference for seven frequency bands.
- MIDI converter: note number, frequency, pitch class, octave, and alternate tuning reference.
- Gain & decibels: amplitude/power ratios and same-reference level changes.
- Routing planner: editable input list, main and monitor bus assignments, phantom power flag, duplicate channel checks, local browser persistence and CSV export.

## Quick start

Clone or download this repository, then run from its root:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. A local HTTP server is needed because the app uses JavaScript modules. Internet access is not required after downloading the source. Audio playback uses Web Audio and requires a user interaction.

## Publish on GitHub Pages

1. Create a public repository, for example `musicians-toolkit`.
2. Upload the contents of this source bundle (not the ZIP itself) to the repository.
3. In repository Settings → Pages, choose GitHub Actions as the source. The included workflow deploys the `dist/` directory on a push to `main`, or can be run manually.
4. Wait for the deployment to complete and open the published URL.

No custom domain or paid hosting is required for a public static project using GitHub Pages. The GitHub account and repository must be created by the maintainer.

## Tests

Requires Node.js 18+.

```sh
npm test
```

Tests cover chord inversions across roots and qualities, scale and diatonic harmony, MIDI conversion, delay and dB math. UI interactions are not covered by these automated tests.

## Project structure

- `dist/index.html` — application shell.
- `dist/style.css` — responsive interface.
- `dist/app.js` — browser interactions and tools.
- `dist/theory.js` — reusable theory and calculation functions.
- `tests/theory.test.js` — automated math and theory tests.
- `.github/workflows/pages.yml` — GitHub Pages deployment.
- `LICENSE` — MIT license.

## Known limitations

- Note names use a neutral pitch-class convention (C♯, E♭, F♯, A♭, B♭). Context-dependent enharmonic spellings are not implemented.
- Progressions are generic harmony exercises; no song catalog or protected music is included.
- Audio uses simple sine reference tones, not sampled piano recordings.
- Routing is a planning aid, not a mixer control surface. It supports one primary monitor bus per input.
- Frequency ranges are approximate listening references, not equipment-specific prescriptions.
- No usage, downloads or adoption statistics are claimed.

## Contributing

Open an issue describing a bug or useful improvement, or submit a pull request with a focused change. Include a test for new theory or calculation behavior when possible. Please keep the app browser-local and accessible.

## License

MIT. See [LICENSE](LICENSE).
