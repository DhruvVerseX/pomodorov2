"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Calendar, Clock, Target, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

interface Session {
  id: string
  userId: string
  date: string
  timestamp: string
  duration: number
  type: "work" | "break"
  completed: boolean
}

interface DashboardProps {
  userId: string
}

export function Dashboard({ userId }: DashboardProps) {
  const [sessions, setSessions] = useState<Session[]>([])
  const [todayStats, setTodayStats] = useState({ sessions: 0, minutes: 0 })
  const [weeklyData, setWeeklyData] = useState<Array<{ day: string; sessions: number }>>([])

  useEffect(() => {
    const loadSessions = () => {
      const allSessions: Session[] = JSON.parse(localStorage.getItem("pomodoro_sessions") || "[]")
      const userSessions = allSessions.filter((session) => session.userId === userId)
      setSessions(userSessions)

      // Calculate today's stats
      const today = new Date().toISOString().split("T")[0]
      const todaySessions = userSessions.filter((session) => session.date === today && session.type === "work")
      setTodayStats({
        sessions: todaySessions.length,
        minutes: todaySessions.reduce((total, session) => total + session.duration, 0),
      })

      // Calculate weekly data
      const weekData = []
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

      for (let i = 6; i >= 0; i--) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        const dateStr = date.toISOString().split("T")[0]
        const dayName = days[date.getDay()]

        const daySessions = userSessions.filter((session) => session.date === dateStr && session.type === "work").length

        weekData.push({ day: dayName, sessions: daySessions })
      }

      setWeeklyData(weekData)
    }

    loadSessions()

    // Listen for storage changes to update in real-time
    const handleStorageChange = () => loadSessions()
    window.addEventListener("storage", handleStorageChange)

    return () => window.removeEventListener("storage", handleStorageChange)
  }, [userId])

  const totalSessions = sessions.filter((s) => s.type === "work").length
  const totalMinutes = sessions.filter((s) => s.type === "work").reduce((total, session) => total + session.duration, 0)
  const averagePerDay =
    totalSessions > 0 ? Math.round(totalMinutes / Math.max(1, new Set(sessions.map((s) => s.date)).size)) : 0

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Sessions</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{todayStats.sessions}</div>
              <p className="text-xs text-muted-foreground">{todayStats.minutes} minutes focused</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{totalSessions}</div>
              <p className="text-xs text-muted-foreground">All time completed</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">
                {Math.round(totalMinutes / 60)}h {totalMinutes % 60}m
              </div>
              <p className="text-xs text-muted-foreground">Time well spent</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Daily Average</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{averagePerDay}m</div>
              <p className="text-xs text-muted-foreground">Per active day</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => [`${value} sessions`, "Sessions"]}
                    labelFormatter={(label) => `${label}`}
                  />
                  <Bar dataKey="sessions" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {sessions.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Recent Sessions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {sessions
                  .filter((s) => s.type === "work")
                  .slice(-5)
                  .reverse()
                  .map((session) => (
                    <div key={session.id} className="flex justify-between items-center p-2 bg-muted rounded">
                      <div>
                        <p className="font-medium">{session.duration} min work session</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(session.timestamp).toLocaleDateString()} at{" "}
                          {new Date(session.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="text-green-600 font-semibold">✓</div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Dashboard
