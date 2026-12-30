import { useEffect, useRef } from 'react'
import buildingScene from '../assets/scenes/building-outdoor.png'
import hallScene from '../assets/scenes/hall-indoor.png'
import hotelScene from '../assets/scenes/hotel-indoor.png'
import parkScene from '../assets/scenes/park-outdoor.png'
import streetScene from '../assets/scenes/street-outdoor.png'
import campusParticipants from '../assets/hero/participants-campus-outdoor.png'
import hotelParticipants from '../assets/hero/participants-hotel-indoor.png'
import lobbyParticipants from '../assets/hero/participants-lobby-indoor.png'
import parkParticipants from '../assets/hero/participants-park-outdoor.png'
import streetParticipants from '../assets/hero/participants-street-outdoor.png'

const tiles = {
  building: { src: buildingScene, position: '50% 44%' },
  campus: { src: campusParticipants, position: '50% 43%' },
  hall: { src: hallScene, position: '50% 48%' },
  hotel: { src: hotelScene, position: '50% 48%' },
  hotelGroup: { src: hotelParticipants, position: '50% 42%' },
  lobby: { src: lobbyParticipants, position: '48% 45%' },
  park: { src: parkScene, position: '50% 48%' },
  parkGroup: { src: parkParticipants, position: '49% 42%' },
  street: { src: streetScene, position: '50% 48%' },
  streetGroup: { src: streetParticipants, position: '50% 43%' },
}

const columns = [
  [tiles.building, tiles.lobby, tiles.park, tiles.streetGroup, tiles.hotel],
  [tiles.parkGroup, tiles.hall, tiles.campus, tiles.hotelGroup, tiles.street],
  [tiles.hotel, tiles.building, tiles.streetGroup, tiles.park, tiles.lobby],
  [tiles.campus, tiles.street, tiles.hotelGroup, tiles.hall, tiles.parkGroup],
  [tiles.streetGroup, tiles.park, tiles.building, tiles.lobby, tiles.hotel],
]

const columnSettings = [
  { duration: '70s', offset: '-7%', tilt: '-0.8deg' },
  { duration: '82s', offset: '-17%', tilt: '0.5deg' },
  { duration: '74s', offset: '-3%', tilt: '-0.35deg' },
  { duration: '88s', offset: '-14%', tilt: '0.75deg' },
  { duration: '78s', offset: '-6%', tilt: '-0.55deg' },
]

function TileSet({ column, clone = false }) {
  return (
    <div className={clone ? 'drift-set drift-set--clone' : 'drift-set'}>
      {column.map((tile, index) => (
        <div className="drift-tile" key={`${tile.src}-${index}`}>
          <img
            src={tile.src}
            alt=""
            style={{ objectPosition: tile.position }}
            draggable="false"
          />
        </div>
      ))}
    </div>
  )
}

export default function DriftWall() {
  const wallRef = useRef(null)

  useEffect(() => {
    const wall = wallRef.current
    const hero = wall?.closest('.hero')
    if (!wall || !hero) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frameId = 0
    let x = 0
    let y = 0

    const renderPointerOffset = () => {
      wall.style.setProperty('--pointer-x', `${x * 13}px`)
      wall.style.setProperty('--pointer-y', `${y * 9}px`)
      frameId = 0
    }

    const handlePointerMove = (event) => {
      if (reducedMotion.matches) return
      const bounds = hero.getBoundingClientRect()
      x = (event.clientX - bounds.left) / bounds.width - 0.5
      y = (event.clientY - bounds.top) / bounds.height - 0.5
      if (!frameId) frameId = requestAnimationFrame(renderPointerOffset)
    }

    const resetPointerOffset = () => {
      x = 0
      y = 0
      if (!frameId) frameId = requestAnimationFrame(renderPointerOffset)
    }

    const handleMotionPreference = () => {
      if (reducedMotion.matches) resetPointerOffset()
    }

    hero.addEventListener('pointermove', handlePointerMove, { passive: true })
    hero.addEventListener('pointerleave', resetPointerOffset)
    reducedMotion.addEventListener('change', handleMotionPreference)

    return () => {
      hero.removeEventListener('pointermove', handlePointerMove)
      hero.removeEventListener('pointerleave', resetPointerOffset)
      reducedMotion.removeEventListener('change', handleMotionPreference)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div className="drift-wall" ref={wallRef} aria-hidden="true">
      <div className="drift-wall-grid">
        {columns.map((column, index) => {
          const setting = columnSettings[index]
          return (
            <div
              className="drift-column"
              key={index}
              style={{
                '--drift-duration': setting.duration,
                '--column-offset': setting.offset,
                '--column-tilt': setting.tilt,
              }}
            >
              <div className="drift-track">
                <TileSet column={column} />
                <TileSet column={column} clone />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
