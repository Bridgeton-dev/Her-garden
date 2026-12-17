// Texture atlases ship as base64 text (src/assets/*.b64.txt) so the whole
// project is text-only in git; decode each into a blob URL for TextureLoader.
// Originals: public/garden/atlas.webp, public/night/daynight-atlas.png,
// public/night/night-atlas.png (PNGs converted to WebP, same dimensions).
import atlasB64 from './assets/atlas.webp.b64.txt?raw'
import daynightB64 from './assets/daynight-atlas.webp.b64.txt?raw'
import nightB64 from './assets/night-atlas.webp.b64.txt?raw'

function blobUrl(b64) {
  const bin = atob(b64.replace(/\s/g, ''))
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return URL.createObjectURL(new Blob([bytes], { type: 'image/webp' }))
}

export const ATLAS_URL = blobUrl(atlasB64)
export const DAYNIGHT_ATLAS_URL = blobUrl(daynightB64)
export const NIGHT_ATLAS_URL = blobUrl(nightB64)
