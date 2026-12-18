"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, CheckCircle2, Sparkles, Building2, Shield, Zap, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { JsonLd } from "@/components/structured-data"
import { baseUrl, company } from "@/lib/company"
import type { GalleryDictionary, GalleryImage } from "@/components/gallery"

type Tab = "features" | "benefits" | "applications"

const tabs: Array<{ key: Tab; icon: LucideIcon }> = [
  { key: "features", icon: Sparkles },
  { key: "benefits", icon: Shield },
  { key: "applications", icon: Building2 },
]

// Centred with inset-y-0 + my-auto, not a translate: the button's own press nudge
// (active:translate-y-px) would replace a -translate-y-1/2 and make the arrow jump.
const navButton =
  "absolute inset-y-0 my-auto bg-background/95 hover:bg-background border border-border shadow-lg z-10 backdrop-blur-xs"

function serviceSchema(image: GalleryImage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: image.title,
    description: image.detailedDescription || image.description,
    provider: { "@type": "Organization", name: company.legalName, url: baseUrl },
    serviceType: "Fire Safety Systems",
    areaServed: { "@type": "Country", name: "Poland" },
  }
}

// Split out of gallery.tsx so the dialog (and Radix Dialog) is only downloaded once a visitor opens an image.
export default function GalleryDialog({
  dictionary,
  galleryImages,
  selectedImage,
  setSelectedImage,
}: {
  dictionary: GalleryDictionary
  galleryImages: GalleryImage[]
  selectedImage: number | null
  setSelectedImage: (index: number | null) => void
}) {
  const image = selectedImage !== null ? galleryImages[selectedImage] : null

  const step = (delta: number) => {
    if (selectedImage === null) return
    setSelectedImage((selectedImage + delta + galleryImages.length) % galleryImages.length)
  }

  // The page's own title/description, saved while an image is open and put back on close.
  const pageMeta = useRef<{ title: string; description: string | null } | null>(null)

  useEffect(() => {
    let metaDescription = document.querySelector('meta[name="description"]')

    if (!image) {
      if (pageMeta.current) {
        document.title = pageMeta.current.title
        if (pageMeta.current.description !== null) metaDescription?.setAttribute("content", pageMeta.current.description)
        pageMeta.current = null
      }
      return
    }

    pageMeta.current ??= { title: document.title, description: metaDescription?.getAttribute("content") ?? null }

    document.title = `${image.title} | ${dictionary.companyNameShort}`

    if (!metaDescription) {
      metaDescription = document.createElement("meta")
      metaDescription.setAttribute("name", "description")
      document.head.appendChild(metaDescription)
    }
    metaDescription.setAttribute("content", image.detailedDescription || image.description)
  }, [image, dictionary.companyNameShort])

  return (
    <Dialog open={image !== null} onOpenChange={(open) => !open && setSelectedImage(null)}>
      <DialogContent className="max-w-5xl p-0 gap-0 overflow-hidden">
        {image && <JsonLd schema={serviceSchema(image)} />}

        <DialogTitle className="sr-only">{image ? `${image.title} - ${dictionary.title}` : dictionary.title}</DialogTitle>
        <DialogDescription className="sr-only">
          {image ? image.detailedDescription || image.description : dictionary.subtitle}
        </DialogDescription>

        {image && (
          <Card className="border-0 shadow-none">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image Section - Left Side */}
              <div className="relative h-64 md:h-[500px] bg-linear-to-br from-muted/50 to-muted overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover"
                  priority
                  decoding="async"
                />

                <Button
                  variant="ghost"
                  size="icon"
                  className={`left-3 ${navButton}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  aria-label={dictionary.navigation.previous}
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className={`right-3 ${navButton}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    step(1)
                  }}
                  aria-label={dictionary.navigation.next}
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>

              {/* Keyed by image so the tabs start on "features" for every image. */}
              <ImageDetails key={selectedImage} image={image} labels={dictionary.modal} />
            </div>
          </Card>
        )}
      </DialogContent>
    </Dialog>
  )
}

function ImageDetails({ image, labels }: { image: GalleryImage; labels: GalleryDictionary["modal"] }) {
  const [activeTab, setActiveTab] = useState<Tab>("features")

  return (
    <CardContent className="p-6 md:p-8 flex flex-col h-full max-h-[500px]">
      <div className="space-y-3 mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">{image.title}</h2>
        <p className="text-sm text-foreground/70 leading-relaxed">{image.detailedDescription || image.description}</p>
      </div>

      <div className="flex gap-2 mb-4 border-b border-border shrink-0">
        {tabs
          .filter(({ key }) => image[key].length > 0)
          .map(({ key, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === key
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 inline mr-2" />
              {labels[key]}
            </button>
          ))}
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        {activeTab === "applications" ? (
          <div className="flex flex-wrap gap-2">
            {image.applications.map((application) => (
              <Badge key={application} variant="outline" className="text-xs py-1.5 px-3">
                {application}
              </Badge>
            ))}
          </div>
        ) : (
          <ul className="space-y-2.5">
            {image[activeTab].map((item) => {
              const ItemIcon = activeTab === "features" ? CheckCircle2 : Zap
              return (
                <li key={item} className="flex items-start gap-2.5">
                  <ItemIcon className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm text-foreground/80 leading-relaxed">{item}</span>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </CardContent>
  )
}
