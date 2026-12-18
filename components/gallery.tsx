"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import dynamic from "next/dynamic"
import { ArrowRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { baseUrl } from "@/lib/company"
import type { Dictionary } from "@/lib/dictionaries"

const loadGalleryDialog = () => import("@/components/gallery-dialog")

// The dialog isn't needed for first paint: prefetch it when the pointer reaches the grid.
const GalleryDialog = dynamic(loadGalleryDialog, { ssr: false })

export type GalleryDictionary = Dictionary["gallery"] & { companyNameShort: string }

/** A gallery photo together with its copy from dictionary.gallery.images. */
export type GalleryImage = GalleryDictionary["images"][number] & {
  src: string
  alt: string
  objectPosition?: string
}

// In the same order as dictionary.gallery.images.
const photos: Array<Pick<GalleryImage, "src" | "alt" | "objectPosition">> = [
  { src: "SSP.webp", alt: "Systemy Sygnalizacji Pożarowej SSP/SAP - Instalacja i serwis" },
  { src: "smokedamper.webp", alt: "Systemy Oddymiania Naturalnego - Klapy dymowe i okna oddymiające" },
  { src: "smokedetector.webp", alt: "Systemy Oddymiania Mechanicznego - Wentylatory oddymiające" },
  { src: "EvacuationLights.webp", alt: "Oświetlenie Awaryjne i Ewakuacyjne - Systemy oświetlenia bezpieczeństwa" },
  { src: "firedoors.webp", alt: "Drzwi Przeciwpożarowe - Montaż i serwis drzwi i bram przeciwpożarowych" },
  { src: "sound.webp", alt: "Systemy Dźwiękowe Ostrzegawcze DSO - Instalacja i konserwacja", objectPosition: "100% center" },
].map((photo) => ({ ...photo, src: `${baseUrl}/images/gallery/${photo.src}` }))

export default function Gallery({ dictionary }: { dictionary: GalleryDictionary }) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  // Mount the dialog on first open and keep it mounted so its close animation still plays.
  const [dialogMounted, setDialogMounted] = useState(false)

  const galleryImages = useMemo<GalleryImage[]>(
    () => photos.map((photo, index) => ({ ...dictionary.images[index], ...photo })),
    [dictionary.images],
  )

  const openImage = (index: number) => {
    setDialogMounted(true)
    setSelectedImage(index)
  }

  return (
    <>
      <section id="gallery" className="py-16 md:py-24">
        <div className="container">
          <SectionHeader title={dictionary.title} subtitle={dictionary.subtitle} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" onPointerEnter={loadGalleryDialog}>
            {galleryImages.map((image, index) => (
              <article
                key={image.src}
                className="relative aspect-4/3 cursor-pointer overflow-hidden rounded-xl ring-1 ring-border transition-shadow duration-300 hover:shadow-lg group"
                itemScope
                itemType="https://schema.org/Service"
              >
                {/* Covers the whole card so the details open by click, tap or keyboard. */}
                <button
                  type="button"
                  className="absolute inset-0 z-10 rounded-xl focus-visible:-outline-offset-4"
                  onClick={() => openImage(index)}
                  aria-label={`${image.title}: ${dictionary.modal.learnMore}`}
                />
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1400px) 33vw, 400px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110 group-focus-within:scale-110"
                  style={image.objectPosition ? { objectPosition: image.objectPosition } : {}}
                  itemProp="image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="text-white font-semibold text-lg mb-2" itemProp="name">{image.title}</h3>
                  <p className="text-white/90 text-sm line-clamp-2" itemProp="description">{image.description}</p>
                  <div className="mt-2 flex items-center text-white/80 text-sm">
                    <span>{dictionary.modal.learnMore}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {dialogMounted && (
        <GalleryDialog
          dictionary={dictionary}
          galleryImages={galleryImages}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
        />
      )}
    </>
  )
}
