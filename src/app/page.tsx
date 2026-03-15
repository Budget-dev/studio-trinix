import { Hero } from "@/components/home/Hero"
import { Services } from "@/components/home/Services"
import { ConceptExplainer } from "@/components/ai/ConceptExplainer"
import { CourseCard } from "@/components/courses/CourseCard"
import { COURSES } from "@/components/courses/CourseData"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Shield, Lock, Search, Terminal } from "lucide-react"

export default function Home() {
  const featuredCourses = COURSES.slice(0, 3)

  return (
    <div className="space-y-0 pb-12">
      <Hero />
      
      {/* Added Expert Services Section */}
      <Services />

      {/* Trust Badges / Stats */}
      <section className="bg-secondary text-secondary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-headline font-bold text-primary mb-1">15k+</div>
              <div className="text-[10px] text-secondary-foreground/70 font-bold uppercase tracking-widest">Active Learners</div>
            </div>
            <div>
              <div className="text-3xl font-headline font-bold text-primary mb-1">45+</div>
              <div className="text-[10px] text-secondary-foreground/70 font-bold uppercase tracking-widest">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl font-headline font-bold text-primary mb-1">92%</div>
              <div className="text-[10px] text-secondary-foreground/70 font-bold uppercase tracking-widest">Job Placement</div>
            </div>
            <div>
              <div className="text-3xl font-headline font-bold text-primary mb-1">24/7</div>
              <div className="text-[10px] text-secondary-foreground/70 font-bold uppercase tracking-widest">Lab Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Concept Explainer Tool Section */}
      <section className="container mx-auto px-4 py-16 scroll-mt-16">
        <div className="text-center max-w-lg mx-auto mb-10">
          <h2 className="font-headline text-2xl md:text-3xl font-bold mb-3">Master Complex Concepts</h2>
          <p className="text-sm text-muted-foreground">Cybersecurity jargon can be overwhelming. Use our interactive tool to demystify any term instantly.</p>
        </div>
        <ConceptExplainer />
      </section>

      {/* Featured Courses */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="max-w-md">
            <h2 className="font-headline text-2xl md:text-3xl font-bold mb-3">Elite Training Programs</h2>
            <p className="text-sm text-muted-foreground">Hand-crafted curriculum designed by industry veterans to take you from zero to security engineer.</p>
          </div>
          <Button variant="outline" size="sm" className="border-2 text-[10px] font-bold h-10 px-6" asChild>
            <Link href="/courses">View All Courses</Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { icon: Shield, title: "Virtual Labs", desc: "Interactive sandboxed environments for safe experimentation." },
                { icon: Lock, title: "Cert Prep", desc: "Comprehensive prep for CISSP, CEH, and Security+ exams." },
                { icon: Search, title: "Job Network", desc: "Direct access to recruiters from top security firms." },
                { icon: Terminal, title: "Real Malware", desc: "Safe analysis of real-world malware samples." },
              ].map((item, idx) => (
                <div key={idx} className="bg-background p-6 rounded-xl shadow-sm border hover:border-primary transition-all duration-300 group">
                  <div className="bg-primary/10 w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-headline font-bold mb-2 text-base">{item.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold text-secondary leading-tight">Why Industry Leaders Trust Trinix Academy</h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                We don't just teach theory. We build practitioners. Our alumni lead security teams at Fortune 500 companies and government agencies globally.
              </p>
              <ul className="space-y-3">
                {["Curriculum updated monthly with latest threats", "1-on-1 mentorship with security engineers", "Lifetime access to the community slack"].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <Lock className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium text-sm">{feat}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="h-12 px-8 bg-secondary text-white hover:bg-secondary/90 shadow-lg shadow-secondary/20 font-bold text-[11px] uppercase tracking-widest mt-4">
                Join the Academy
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
