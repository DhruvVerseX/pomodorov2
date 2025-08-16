"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Timer, Mail, Lock } from "lucide-react"
import { motion } from "framer-motion"
import { useToast } from "@/hooks/use-toast"

interface AuthFormProps {
  onLogin: (user: { id: string; email: string }) => void
}

export function AuthForm({ onLogin }: AuthFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (isSignUp: boolean) => {
    if (!email || !password) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      if (isSignUp) {
        // Save user to localStorage (in real app, this would be a database)
        const users = JSON.parse(localStorage.getItem("pomodoro_users") || "[]")
        const existingUser = users.find((u: any) => u.email === email)

        if (existingUser) {
          toast({
            title: "Error",
            description: "User already exists. Please sign in instead.",
            variant: "destructive",
          })
          setIsLoading(false)
          return
        }

        const newUser = {
          id: Date.now().toString(),
          email,
          password, // In real app, this would be hashed
          createdAt: new Date().toISOString(),
        }

        users.push(newUser)
        localStorage.setItem("pomodoro_users", JSON.stringify(users))

        toast({
          title: "Account created!",
          description: "Welcome to Pomodoro Focus.",
        })

        onLogin({ id: newUser.id, email: newUser.email })
      } else {
        // Sign in
        const users = JSON.parse(localStorage.getItem("pomodoro_users") || "[]")
        const user = users.find((u: any) => u.email === email && u.password === password)

        if (user) {
          toast({
            title: "Welcome back!",
            description: "Successfully signed in.",
          })
          onLogin({ id: user.id, email: user.email })
        } else {
          toast({
            title: "Error",
            description: "Invalid email or password.",
            variant: "destructive",
          })
        }
      }

      setIsLoading(false)
    }, 1000)
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-4"
        >
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <Timer className="w-8 h-8 text-white" />
          </div>
        </motion.div>
        <CardTitle className="text-2xl font-bold">Pomodoro Focus</CardTitle>
        <p className="text-muted-foreground">Boost your productivity with focused work sessions</p>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="signin" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="signin-email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signin-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="signin-password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signin-password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button onClick={() => handleSubmit(false)} className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </TabsContent>

          <TabsContent value="signup" className="space-y-4 mt-6">
            <div className="space-y-2">
              <Label htmlFor="signup-email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="signup-password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button onClick={() => handleSubmit(true)} className="w-full" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Sign Up"}
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
