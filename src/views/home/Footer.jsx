import './Footer.css'

export default function Footer() {
  return (
    <footer className="credits">
      <div>
        <p><strong>Credits</strong></p>
        <p>Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc. Sprites © Nintendo, Creatures Inc. and GAME FREAK inc., served by <a href="https://pokeapi.co/">PokéAPI</a>.</p>
        <p>This is a personal, non-commercial fan project. It isn't affiliated with, endorsed by or sponsored by Nintendo, Creatures Inc., GAME FREAK inc. or The Pokémon Company.</p>
        <p>The night lake, the town and its characters are original pixel art.</p>
      </div>
      <p className="credits-links">
        <a href="#/quick">Plain version</a>
        <a href="https://github.com/noeljj77/portfolio">Source code</a>
        <a href="#/top">Back to top</a>
      </p>
    </footer>
  )
}
