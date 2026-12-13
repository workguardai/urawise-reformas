import { brandImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Urawise Reformas: reformas y mudanzas en Barcelona'

export default function OpenGraphImage() {
  return brandImage({ headline: 'Reformas y mudanzas en Barcelona', line: 'Visita y presupuesto gratis' })
}
