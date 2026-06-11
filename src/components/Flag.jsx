import React from 'react'
import { TEAM_CODES } from '../data/worldcup.js'

// flagcdn.com only serves these exact widths
const CDN_SIZES = [20, 40, 80, 160, 320, 640]

function snapSize(size) {
  return CDN_SIZES.find(s => s >= size) ?? 640
}

export default function Flag({ team, size = 24 }) {
  const code = TEAM_CODES[team]
  if (!code) return null
  const cdnSize = snapSize(size)
  const cdnSize2x = snapSize(size * 2)
  return (
    <img
      src={`https://flagcdn.com/w${cdnSize}/${code}.png`}
      srcSet={`https://flagcdn.com/w${cdnSize2x}/${code}.png 2x`}
      width={size}
      alt={team}
      className="inline-block rounded-sm shadow-sm flex-shrink-0"
      style={{ aspectRatio: '4/3', objectFit: 'cover', height: 'auto' }}
    />
  )
}
