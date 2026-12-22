import { useState } from 'react'

const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated'

/** Animated Pokémon sprite from PokéAPI, enlarged by a whole number so its pixels stay square. */
export default function PokeSprite({ dex, name = '', scale = 2, shiny = false, back = false, className = '', ...rest }) {
  const [size, setSize] = useState(null)
  const [missing, setMissing] = useState(false)
  if (missing) return null
  return (
    <img
      {...rest}
      className={`poke ${className}`}
      src={`${SPRITES}/${back ? 'back/' : ''}${shiny ? 'shiny/' : ''}${dex}.gif`}
      alt={name}
      width={size?.width}
      height={size?.height}
      onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) => setSize({ width: naturalWidth * scale, height: naturalHeight * scale })}
      onError={() => setMissing(true)}
    />
  )
}
