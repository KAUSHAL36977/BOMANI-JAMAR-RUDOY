import Image from 'next/image'

// Real BOMANI car images
export const logoImage = '/images/logo.svg'
export const carFrontImage = '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.57_7686c048.jpg'
export const carSideImage = '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_11751b88.jpg'
export const carProfileImage = '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_3160fe47.jpg'

// Additional BOMANI images for galleries and showcases
export const bomaniImages = [
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.57_7686c048.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.57_a6563bd0.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.57_cdeb9216.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.57_d9471e40.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_11751b88.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_3160fe47.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_4e4848c6.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_5b594659.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_7c912ca6.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_94a3a885.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_a1776256.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_d55d386e.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_da5427f3.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.58_e5a964e1.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.59_02275fcb.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.59_4469108a.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.59_44b93df1.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.59_c62d12d8.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.23.59_dbedaaf7.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.24.47_01d8dca2.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.24.47_5efb8e84.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.24.47_b177af33.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.24.47_e08b5baf.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.24.48_125d282b.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.24.48_1e3a085b.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.24.48_5f630c1d.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.26.36_85603cb3.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.26.36_c7222111.jpg',
  '/images/bomani/WhatsApp Image 2025-08-24 at 09.26.36_e5071569.jpg'
]

// Image component with fallback
export function ImageWithFallback(props: {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  style?: React.CSSProperties
  priority?: boolean
}) {
  return (
    <Image
      {...props}
      alt={props.alt}
      fill={!props.width || !props.height}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      quality={90}
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
    />
  )
}
