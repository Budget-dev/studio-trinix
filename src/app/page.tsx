import { Hero } from "@/components/home/Hero"
import { ConceptExplainer } from "@/components/ai/ConceptExplainer"
import { CourseCard } from "@/components/courses/CourseCard"
import { COURSES } from "@/components/courses/CourseData"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Shield, Lock, Search, Terminal } from "lucide-react"

export default function Home() {
  const featuredCourses = COURSES.slice(0, 3)

  return (
    <div className="space-y-12 md:space-y-16 pb-12">
      <Hero />

      {/* Trust Badges / Stats */}
      <section className="bg-secondary text-secondary-foreground py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-headline font-bold text-primary mb-0.5">15k+</div>
              <div className="text-[9px] text-secondary-foreground/70 font-medium uppercase tracking-widest">Active Learners</div>
            </div>
            <div>
              <div className="text-2xl font-headline font-bold text-primary mb-0.5">45+</div>
              <div className="text-[9px] text-secondary-foreground/70 font-medium uppercase tracking-widest">Expert Instructors</div>
            </div>
            <div>
              <div className="text-2xl font-headline font-bold text-primary mb-0.5">92%</div>
              <div className="text-[9px] text-secondary-foreground/70 font-medium uppercase tracking-widest">Job Placement</div>
            </div>
            <div>
              <div className="text-2xl font-headline font-bold text-primary mb-0.5">24/7</div>
              <div className="text-[9px] text-secondary-foreground/70 font-medium uppercase tracking-widest">Lab Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Concept Explainer Tool Section */}
      <section className="container mx-auto px-4 scroll-mt-16">
        <div className="text-center max-w-lg mx-auto mb-8">
          <h2 className="font-headline text-xl md:text-2xl font-bold mb-2">Master Complex Concepts</h2>
          <p className="text-xs text-muted-foreground">Cybersecurity jargon can be overwhelming. Use our interactive tool to demystify any term instantly.</p>
        </div>
        <ConceptExplainer />
      </section>

      {/* Featured Courses */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
          <div className="max-w-md">
            <h2 className="font-headline text-xl md:text-2xl font-bold mb-2">Elite Training Programs</h2>
            <p className="text-xs text-muted-foreground">Hand-crafted curriculum designed by industry veterans to take you from zero to security engineer.</p>
          </div>
          <Button variant="outline" size="sm" className="border-2 text-[10px] font-bold h-9" asChild>
            <Link href="/courses">View All Courses</Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-primary/5 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Shield, title: "Virtual Labs", desc: "Interactive sandboxed environments for safe experimentation." },
                { icon: Lock, title: "Cert Prep", desc: "Comprehensive prep for CISSP, CEH, and Security+ exams." },
                { icon: Search, title: "Job Network", desc: "Direct access to recruiters from top security firms." },
                { icon: Terminal, title: "Real Malware", desc: "Safe analysis of real-world malware samples." },
              ].map((item, idx) => (
                <div key={idx} className="bg-background p-4 rounded-lg shadow-sm border hover:border-primary transition-colors">
                  <div className="bg-primary/10 w-8 h-8 rounded flex items-center justify-center mb-2">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <h4 className="font-headline font-bold mb-1 text-sm">{item.title}</h4>
                  <p className="text-[10px] text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="space-y-5">
              <h2 className="font-headline text-2xl font-bold text-secondary">Why Industry Leaders Trust Trinix Academy</h2>
              <p className="text-sm text-muted-foreground">
                We don't just teach theory. We build practitioners. Our alumni lead security teams at Fortune 500 companies and government agencies globally.
              </p>
              <ul className="space-y-2">
                {["Curriculum updated monthly with latest threats", "1-on-1 mentorship with security engineers", "Lifetime access to the community slack"].map((feat, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <Lock className="w-2 h-2 text-white" />
                    </div>
                    <span className="font-medium text-xs">{feat}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="h-11 px-6 bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20 font-bold text-[10px] uppercase tracking-widest">
                Join the Academy
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
