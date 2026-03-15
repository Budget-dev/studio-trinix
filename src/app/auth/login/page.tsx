
import Link from "next/link"
import { Shield, Lock, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-primary/5">
      <Card className="w-full max-w-md shadow-2xl border-none">
        <CardHeader className="text-center pb-8 pt-10">
          <div className="flex justify-center mb-4">
            <div className="bg-primary p-3 rounded-2xl">
              <Shield className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="font-headline text-3xl font-bold">Welcome Back</CardTitle>
          <CardDescription>Secure login for Trinix CyberAcademy agents</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input className="pl-10 h-12" placeholder="Email address" type="email" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input className="pl-10 h-12" placeholder="Password" type="password" />
            </div>
          </div>
          <div className="flex justify-end">
            <Link href="#" className="text-sm text-primary font-bold hover:underline">Forgot Password?</Link>
          </div>
          <Button className="w-full h-12 bg-primary hover:bg-primary/90 font-bold uppercase tracking-widest shadow-lg shadow-primary/20">
            Establish Link
          </Button>
        </CardContent>
        <CardFooter className="pb-10 pt-2 flex justify-center border-t mt-6">
          <p className="text-sm text-muted-foreground">
            Don't have an access key?{" "}
            <Link href="/auth/register" className="text-primary font-bold hover:underline">Register Now</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
