import { Hero } from "@/components/home/Hero"
import { Services } from "@/components/home/Services"
import { FeaturedCourses } from "@/components/home/FeaturedCourses"
import { AboutIntro } from "@/components/home/AboutIntro"
import { Difference } from "@/components/home/Difference"
import { TrainingCoursesGrid } from "@/components/home/TrainingCoursesGrid"

export default function Home() {
  return (
    <div className="space-y-0 pb-20">
      <Hero />
      <TrainingCoursesGrid />
      <Services />
      <AboutIntro />
      <Difference />
      <FeaturedCourses />
    </div>
  )
}
