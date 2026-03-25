
"use client"

import { useState, useEffect } from "react"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ALL_COURSES } from "@/components/courses/CourseData"
import { BookOpen, CheckCircle2, Trophy, Clock, PlayCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function DashboardPage() {
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([])

  useEffect(() => {
    // Simulate enrolled courses from the master list after hydration
    const courses = ALL_COURSES.slice(0, 2).map(course => ({
      ...course,
      progress: 45, 
    }))
    setEnrolledCourses(courses)
  }, [])
  
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6">
        <div>
          <h1 className="font-headline text-4xl font-bold text-secondary mb-2">Welcome Back, Agent Smith</h1>
          <p className="text-muted-foreground">Your cybersecurity training is on track. You've completed 4 modules this week!</p>
        </div>
        <div className="flex items-center gap-4 bg-primary/10 p-4 rounded-2xl border border-primary/20">
          <div className="bg-primary p-3 rounded-xl text-primary-foreground shadow-lg shadow-primary/30">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-sm font-bold uppercase tracking-wider text-primary">Level 4 Certified</div>
            <div className="text-2xl font-headline font-bold text-secondary">12,450 XP</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <Card className="border-none shadow-lg bg-gradient-to-br from-secondary to-secondary/90 text-secondary-foreground overflow-hidden relative">
          <div className="absolute -right-4 -top-4 opacity-10">
            <BookOpen className="w-32 h-32" />
          </div>
          <CardHeader>
            <CardTitle className="text-lg opacity-80 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Enrolled Courses
            </CardTitle>
            <CardContent className="p-0 pt-4">
              <div className="text-4xl font-headline font-bold">{enrolledCourses.length}</div>
            </CardContent>
          </CardHeader>
        </Card>
        
        <Card className="border-none shadow-lg bg-white overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg text-muted-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" /> Modules Completed
            </CardTitle>
            <CardContent className="p-0 pt-4">
              <div className="text-4xl font-headline font-bold">24 <span className="text-lg font-normal text-muted-foreground">/ 85</span></div>
            </CardContent>
          </CardHeader>
        </Card>

        <Card className="border-none shadow-lg bg-white overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" /> Training Hours
            </CardTitle>
            <CardContent className="p-0 pt-4">
              <div className="text-4xl font-headline font-bold">156.4 <span className="text-lg font-normal text-muted-foreground">hrs</span></div>
            </CardContent>
          </CardHeader>
        </Card>
      </div>

      <h2 className="font-headline text-2xl font-bold mb-6 flex items-center gap-2">
        <PlayCircle className="w-6 h-6 text-primary" /> Continue Learning
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {enrolledCourses.map(course => (
          <Card key={course.id} className="group hover:border-primary transition-all duration-300 overflow-hidden shadow-sm">
            <div className="flex flex-col sm:flex-row">
              <div className="w-full sm:w-48 relative h-48 sm:h-auto">
                <Image src={course.image} alt={course.title} fill className="object-cover" />
              </div>
              <div className="flex-1 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-headline font-bold text-lg mb-1">{course.title}</h3>
                    <p className="text-sm text-muted-foreground">Next: Module 4 - Advanced Network Analysis</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-primary">{course.progress}%</div>
                  </div>
                </div>
                <Progress value={course.progress} className="h-2 mb-6" />
                <div className="flex gap-3">
                  <Link href={course.href} className="flex-grow">
                    <button className="w-full py-2 px-4 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors text-sm font-bold uppercase tracking-wider">
                      Resume Training
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
