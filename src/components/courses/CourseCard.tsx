
import Image from "next/image"
import Link from "next/link"
import { Clock, User, BarChart3, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Course } from "./CourseData"

export function CourseCard({ course }: { course: Course }) {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden border hover:border-primary/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-video overflow-hidden">
        <Image 
          src={course.thumbnail} 
          alt={course.title} 
          fill 
          className="object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-primary hover:bg-primary font-headline uppercase tracking-wider text-[10px]">
            {course.category}
          </Badge>
        </div>
      </div>
      
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3 font-medium">
          <span className="flex items-center gap-1">
            <BarChart3 className="w-3.5 h-3.5 text-primary" />
            {course.level}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-primary" />
            {course.duration}
          </span>
        </div>
        
        <h3 className="font-headline text-xl font-bold mb-3 group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-grow">
          {course.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-muted overflow-hidden">
              <Image src={`https://picsum.photos/seed/${course.instructor}/50/50`} alt={course.instructor} width={32} height={32} />
            </div>
            <span className="text-xs font-semibold">{course.instructor}</span>
          </div>
          <Button variant="ghost" size="sm" className="group/btn text-primary hover:text-primary hover:bg-primary/5 p-0" asChild>
            <Link href={`/courses/${course.id}`}>
              Details
              <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
