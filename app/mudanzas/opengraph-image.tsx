import { brandImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Mudanzas en Barcelona sin complicaciones'

export default function OpenGraphImage() {
  return brandImage({ headline: 'Mudanzas en Barcelona', line: 'Presupuesto cerrado por escrito' })
}
