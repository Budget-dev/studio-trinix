
import { Hero } from "@/components/home/Hero"
import { Services } from "@/components/home/Services"
import { FeaturedCourses } from "@/components/home/FeaturedCourses"
import { AboutIntro } from "@/components/home/AboutIntro"

export default function Home() {
  return (
    <div className="space-y-0 pb-20">
      <Hero />
      <Services />
      <AboutIntro />
      <FeaturedCourses />
    </div>
  )
}
