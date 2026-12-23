# Noel John Jacob: portfolio

My portfolio, built as a Gen 3 style Pokédex. Scroll through my projects and each one reveals its Pokémon, or walk around a small pixel town.

**[Open the site](https://noeljj77.github.io/portfolio/)** · In a hurry? [Quick View](https://noeljj77.github.io/portfolio/#/quick) has everything on one plain page.

![The Pokédex showing my SilhouDex project, with Gengar on its screen](docs/screenshot.png)

There's more hidden in here than it looks. Try poking things.

## The town

My six projects live in Port Main as Pokémon. Walk up to one and talk to it to open its entry. Can you find all six?

| | Keyboard | Touch |
|---|---|---|
| Walk | Arrow keys or WASD | D-pad |
| Look, talk, continue | Enter, Space or Z | A |

## How it's built

React, Vite and plain JavaScript, with no game or animation library.

- The night lake and the town are drawn in code on HTML canvas.
- Scroll effects use one small hook that writes progress to a CSS variable, so scrolling never re-renders React.
- The town runs on a fixed 60-steps-a-second loop outside React.
- It all works by keyboard, and animations switch off if you prefer reduced motion.

## Run it

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

`npm test` runs the tests, and `npm run build` makes the production build. Every push to `main` is tested and deployed to GitHub Pages.

## Edit the content

All the text about me lives in `src/data/`, and every page reads from it:

| File | What's in it |
|---|---|
| `profile.js` | Name, role, about text and links |
| `projects.js` | Projects, in the same order as my GitHub pins |
| `party.js` | The Pokémon for each project |
| `experience.js`, `education.js`, `skills.js` | The rest of my résumé |

## Credits

The lake, the town and my character are original pixel art.

Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc., who own the sprites. They load from [PokéAPI](https://pokeapi.co/), and the animated Greninja comes from the [Pokémon Showdown](https://pokemonshowdown.com/credits) sprite artists. This is a personal, non-commercial fan project, not affiliated with or endorsed by Nintendo, Creatures Inc., GAME FREAK inc. or The Pokémon Company.
