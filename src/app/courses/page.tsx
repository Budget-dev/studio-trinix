
import { COURSES } from "@/components/courses/CourseData"
import { CourseCard } from "@/components/courses/CourseCard"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CoursesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mb-16">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-secondary mb-4">Course Catalog</h1>
        <p className="text-lg text-muted-foreground">
          Whether you're starting fresh or leveling up, find the perfect program to advance your cybersecurity career.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-12">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input className="pl-10 h-12 text-lg border-2" placeholder="Search for courses, skills, or instructors..." />
        </div>
        <Button variant="outline" className="h-12 px-6 border-2 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COURSES.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      <div className="mt-20 p-12 rounded-3xl bg-secondary text-secondary-foreground relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Shield className="w-64 h-64" />
        </div>
        <h3 className="font-headline text-3xl font-bold mb-4 relative z-10">Can't find what you're looking for?</h3>
        <p className="text-secondary-foreground/70 max-w-xl mx-auto mb-8 relative z-10">
          We offer custom corporate training paths and specialized bootcamps for enterprise security teams.
        </p>
        <Button className="bg-primary hover:bg-primary/90 relative z-10 font-bold px-8 h-12 uppercase tracking-widest">
          Contact Training Specialist
        </Button>
      </div>
    </div>
  )
}
