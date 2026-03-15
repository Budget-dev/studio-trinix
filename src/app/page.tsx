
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
    <div className="space-y-24 pb-20">
      <Hero />

      {/* Trust Badges / Stats */}
      <section className="bg-secondary text-secondary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-headline font-bold text-primary mb-2">15k+</div>
              <div className="text-sm text-secondary-foreground/70 font-medium uppercase tracking-widest">Active Learners</div>
            </div>
            <div>
              <div className="text-4xl font-headline font-bold text-primary mb-2">45+</div>
              <div className="text-sm text-secondary-foreground/70 font-medium uppercase tracking-widest">Expert Instructors</div>
            </div>
            <div>
              <div className="text-4xl font-headline font-bold text-primary mb-2">92%</div>
              <div className="text-sm text-secondary-foreground/70 font-medium uppercase tracking-widest">Job Placement</div>
            </div>
            <div>
              <div className="text-4xl font-headline font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-secondary-foreground/70 font-medium uppercase tracking-widest">Lab Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Concept Explainer Tool Section */}
      <section className="container mx-auto px-4 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Master Complex Concepts</h2>
          <p className="text-muted-foreground">Cybersecurity jargon can be overwhelming. Use our interactive tool to demystify any term instantly.</p>
        </div>
        <ConceptExplainer />
      </section>

      {/* Featured Courses */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-xl">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Elite Training Programs</h2>
            <p className="text-muted-foreground">Hand-crafted curriculum designed by industry veterans to take you from zero to security engineer.</p>
          </div>
          <Button variant="outline" size="lg" className="border-2" asChild>
            <Link href="/courses">View All Courses</Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Why Us Section */}
      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Shield, title: "Virtual Labs", desc: "Interactive sandboxed environments for safe experimentation." },
                { icon: Lock, title: "Cert Prep", desc: "Comprehensive prep for CISSP, CEH, and Security+ exams." },
                { icon: Search, title: "Job Network", desc: "Direct access to recruiters from top security firms." },
                { icon: Terminal, title: "Real Malware", desc: "Safe analysis of real-world malware samples." },
              ].map((item, idx) => (
                <div key={idx} className="bg-background p-6 rounded-2xl shadow-sm border hover:border-primary transition-colors">
                  <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-headline font-bold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="space-y-8">
              <h2 className="font-headline text-4xl font-bold text-secondary">Why Industry Leaders Trust Trinix Academy</h2>
              <p className="text-lg text-muted-foreground">
                We don't just teach theory. We build practitioners. Our alumni lead security teams at Fortune 500 companies and government agencies globally.
              </p>
              <ul className="space-y-4">
                {["Curriculum updated monthly with latest threats", "1-on-1 mentorship with security engineers", "Lifetime access to the community slack"].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <Lock className="w-3 h-3 text-white" />
                    </div>
                    <span className="font-medium">{feat}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="h-14 px-8 bg-secondary text-white hover:bg-secondary/90 shadow-xl shadow-secondary/20">
                Join the Academy
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
