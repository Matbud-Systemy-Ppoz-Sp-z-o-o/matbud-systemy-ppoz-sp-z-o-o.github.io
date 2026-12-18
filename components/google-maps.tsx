"use client"

import { useEffect, useRef, useState } from "react"
import { company } from "@/lib/company"

// With NEXT_PUBLIC_GOOGLE_MAPS_API_KEY set at build time this shows an interactive map with the
// company's Google Business Profile; without it, a plain Google Maps embed.
const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""

const searchQuery = "Matbud Systemy Ppoż"
const fallbackPosition = { lat: company.geo.latitude, lng: company.geo.longitude }
const fullAddress = `${company.address.street}, ${company.address.postalCode} ${company.address.city}, Polska`
const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(searchQuery)}&output=embed&hl=pl&z=15`

const frame = "bg-card rounded-lg shadow-xs overflow-hidden h-full flex flex-col"

export default function GoogleMaps({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [mapError, setMapError] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!apiKey || !container) return

    let pollTimer: ReturnType<typeof setInterval> | undefined

    const showMap = () => {
      // Wait a frame so reading the container's size doesn't force a reflow.
      requestAnimationFrame(() => {
        try {
          createMap(container)
          setMapLoaded(true)
        } catch (error) {
          console.error("Error initializing Google Maps:", error)
          setMapError(true)
        }
      })
    }

    const loadScript = () => {
      if (window.google?.maps) return showMap()

      // Another map on the page is already loading the script: wait for it.
      if (document.querySelector('script[src*="maps.googleapis.com"]')) {
        pollTimer = setInterval(() => {
          if (window.google?.maps) {
            clearInterval(pollTimer)
            showMap()
          }
        }, 100)
        return
      }

      window.__initGoogleMaps = showMap
      const script = document.createElement("script")
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&loading=async&libraries=places&callback=__initGoogleMaps&language=pl`
      script.async = true
      script.onerror = () => {
        console.error("Failed to load Google Maps")
        setMapError(true)
      }
      document.head.appendChild(script)
    }

    // Only load the Maps script once the map is about to scroll into view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          loadScript()
        }
      },
      { rootMargin: "50px" },
    )
    observer.observe(container)

    return () => {
      observer.disconnect()
      clearInterval(pollTimer)
      delete window.__initGoogleMaps
    }
  }, [])

  if (!apiKey || mapError) {
    return (
      <div className={`${frame} ${className}`}>
        <iframe
          src={embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0, minHeight: "450px" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full flex-1"
          title={`${company.name} - Lokalizacja`}
        />
      </div>
    )
  }

  return (
    <div className={`${frame} ${className}`}>
      <div ref={containerRef} className="w-full flex-1" style={{ minHeight: "450px", zIndex: 0 }} />
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-sm text-muted-foreground">Ładowanie mapy...</p>
          </div>
        </div>
      )}
    </div>
  )
}

/** Draws the map and pins the company's Business Profile, or its address if Places can't find it. */
function createMap(container: HTMLElement) {
  const { maps } = window.google!
  const map = new maps.Map(container, {
    center: fallbackPosition,
    zoom: 15,
    mapTypeControl: true,
    streetViewControl: true,
    fullscreenControl: true,
    zoomControl: true,
  })

  const pin = (position: LatLng, title: string, content: string) => {
    const marker = new maps.Marker({ position, map, title })
    const infoWindow = new maps.InfoWindow({ content })
    marker.addListener("click", () => infoWindow.open(map, marker))
    infoWindow.open(map, marker)
  }

  const request = {
    query: searchQuery,
    fields: ["name", "formatted_address", "place_id", "geometry", "rating", "user_ratings_total", "opening_hours", "website", "formatted_phone_number"],
  }

  new maps.places.PlacesService(map).findPlaceFromQuery(request, (results, status) => {
    const place = status === maps.places.PlacesServiceStatus.OK ? results?.[0] : undefined

    if (!place) {
      pin(fallbackPosition, company.legalName, `
        <div style="padding: 8px;">
          <strong>${company.legalName}</strong><br>
          ${fullAddress}
        </div>
      `)
      return
    }

    const location = place.geometry?.location
    if (!location) return
    map.setCenter(location)

    const name = place.name || company.legalName
    let content = `<div style="padding: 12px; min-width: 200px;"><strong style="font-size: 16px;">${name}</strong><br>`
    if (place.formatted_address) {
      content += `<div style="margin-top: 8px; color: #666;">${place.formatted_address}</div>`
    }
    if (place.rating) {
      const count = place.user_ratings_total ? ` (${place.user_ratings_total} opinii)` : ""
      content += `<div style="margin-top: 8px;"><span style="color: #f57c00;">★</span> ${place.rating}${count}</div>`
    }
    if (place.formatted_phone_number) {
      content += `<div style="margin-top: 8px;">📞 ${place.formatted_phone_number}</div>`
    }
    if (place.website) {
      content += `<div style="margin-top: 8px;"><a href="${place.website}" target="_blank" style="color: #1976d2;">Strona internetowa</a></div>`
    }
    content += `</div>`

    pin(location, name, content)
  })
}

// The small part of the Google Maps JavaScript API used above.
type LatLng = { lat: number; lng: number } | object

interface GoogleMap {
  setCenter(position: LatLng): void
}

interface Place {
  name?: string
  formatted_address?: string
  geometry?: { location?: LatLng }
  rating?: number
  user_ratings_total?: number
  formatted_phone_number?: string
  website?: string
}

declare global {
  interface Window {
    __initGoogleMaps?: () => void
    google?: {
      maps: {
        Map: new (element: HTMLElement, options: object) => GoogleMap
        Marker: new (options: { position: LatLng; map: GoogleMap; title: string }) => {
          addListener(event: string, handler: () => void): void
        }
        InfoWindow: new (options: { content: string }) => { open(map: GoogleMap, anchor: unknown): void }
        places: {
          PlacesService: new (map: GoogleMap) => {
            findPlaceFromQuery(
              request: { query: string; fields: string[] },
              callback: (results: Place[] | null, status: string) => void,
            ): void
          }
          PlacesServiceStatus: { OK: string }
        }
      }
    }
  }
}
