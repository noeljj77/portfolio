import { useState } from 'react'

const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated'
// Pokémon newer than that sprite set, drawn in the same style by the Showdown community.
const NEWER = { 658: 'https://play.pokemonshowdown.com/sprites/gen5ani/greninja.gif' }

/** Animated Pokémon sprite, enlarged by a whole number so its pixels stay square. Hidden until loaded, so it never flashes up small. */
export default function PokeSprite({ dex, name = '', scale = 2, back = false, className = '', ...rest }) {
  const [size, setSize] = useState(null)
  const [missing, setMissing] = useState(false)
  if (missing) return null
  return (
    <img
      {...rest}
      className={`poke ${className}`}
      src={NEWER[dex] ?? `${SPRITES}/${back ? 'back/' : ''}${dex}.gif`}
      alt={name}
      width={size?.width}
      height={size?.height}
      style={size ? undefined : { visibility: 'hidden' }}
      onLoad={({ currentTarget: { naturalWidth, naturalHeight } }) => setSize({ width: naturalWidth * scale, height: naturalHeight * scale })}
      onError={() => setMissing(true)}
    />
  )
}
