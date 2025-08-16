import { createClient, isSupabaseConfigured } from "@/lib/supabase/server"
import PomodoroApp from "@/components/pomodoro-app"
import LandingPage from "@/components/landing-page"

export default async function Home() {
  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <h1 className="text-2xl font-bold mb-4 text-foreground">Connect Supabase to get started</h1>
      </div>
    )
  }

  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return <LandingPage />
  }

  return <PomodoroApp user={user} />
}
