import Image from "next/image"
import { CheckCircle } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { StatList } from "@/components/stat-list"
import { images } from "@/lib/company"
import type { Dictionary } from "@/lib/dictionaries"


export default function AboutUs({ dictionary }: { dictionary: Dictionary["aboutUs"] }) {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container">
        <SectionHeader title={dictionary.title} subtitle={dictionary.subtitle} />

        <div className="grid md:grid-cols-2 gap-12 items-stretch">
          <div className="relative min-h-[500px] md:min-h-[600px] overflow-hidden rounded-xl ring-1 ring-border shadow-sm">
            <Image
              src={images.about}
              alt={dictionary.aboutImageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1400px) 50vw, 650px"
              className="object-cover"
              style={{ objectPosition: '66% center' }}
              loading="lazy"
              quality={30}
              decoding="async"
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold">{dictionary.historyTitle}</h3>
            <p className="text-muted-foreground">{dictionary.historyContent}</p>

            <h3 className="text-2xl font-bold">{dictionary.missionTitle}</h3>
            <p className="text-muted-foreground">{dictionary.missionContent}</p>

            <div className="space-y-4 mt-6">
              <h4 className="text-xl font-semibold">{dictionary.valuesTitle}</h4>
              <ul className="space-y-2">
                {dictionary.values.map((value, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <StatList stats={dictionary.stats} className="mt-16" />
      </div>
    </section>
  )
}
