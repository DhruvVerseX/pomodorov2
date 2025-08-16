"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, RotateCcw, Coffee, Briefcase } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useToast } from "@/hooks/use-toast"

interface Task {
  id: string
  title: string
  description: string | null
  status: "pending" | "in-progress" | "completed"
  sessions_completed: number
  created_at: string
  updated_at: string
}

interface PomodoroTimerProps {
  userId: string
  workDuration: number
  breakDuration: number
  selectedTask?: Task | null
  onSessionCompleted?: (taskId: string) => void
}

type TimerMode = "work" | "break"
type TimerStatus = "idle" | "running" | "paused"

export function PomodoroTimer({
  userId,
  workDuration,
  breakDuration,
  selectedTask,
  onSessionCompleted,
}: PomodoroTimerProps) {
  const [timeLeft, setTimeLeft] = useState(workDuration * 60)
  const [mode, setMode] = useState<TimerMode>("work")
  const [status, setStatus] = useState<TimerStatus>("idle")
  const [completedSessions, setCompletedSessions] = useState(0)
  const { toast } = useToast()

  const totalTime = mode === "work" ? workDuration * 60 : breakDuration * 60
  const progress = ((totalTime - timeLeft) / totalTime) * 100

  const saveSession = useCallback(
    async (sessionType: TimerMode, duration: number) => {
      const session = {
        id: Date.now().toString(),
        userId,
        date: new Date().toISOString().split("T")[0],
        timestamp: new Date().toISOString(),
        duration,
        type: sessionType,
        completed: true,
      }

      const existingSessions = JSON.parse(localStorage.getItem("pomodoro_sessions") || "[]")
      existingSessions.push(session)
      localStorage.setItem("pomodoro_sessions", JSON.stringify(existingSessions))

      if (sessionType === "work") {
        setCompletedSessions((prev) => prev + 1)

        if (selectedTask && onSessionCompleted) {
          onSessionCompleted(selectedTask.id)
        }
      }
    },
    [userId, selectedTask, onSessionCompleted],
  )

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const startTimer = () => {
    setStatus("running")
  }

  const pauseTimer = () => {
    setStatus("paused")
  }

  const resetTimer = () => {
    setStatus("idle")
    setTimeLeft(mode === "work" ? workDuration * 60 : breakDuration * 60)
  }

  const switchMode = () => {
    const newMode = mode === "work" ? "break" : "work"
    setMode(newMode)
    setTimeLeft(newMode === "work" ? workDuration * 60 : breakDuration * 60)
    setStatus("idle")
  }

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (status === "running" && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && status === "running") {
      // Session completed
      const sessionDuration = mode === "work" ? workDuration : breakDuration
      saveSession(mode, sessionDuration)

      const taskInfo = selectedTask ? ` for "${selectedTask.title}"` : ""
      toast({
        title: mode === "work" ? `Work session completed!${taskInfo}` : "Break completed!",
        description: mode === "work" ? "Great job! Time for a break." : "Break over! Ready to focus?",
      })

      // Auto-switch to next mode
      const nextMode = mode === "work" ? "break" : "work"
      setMode(nextMode)
      setTimeLeft(nextMode === "work" ? workDuration * 60 : breakDuration * 60)
      setStatus("idle")
    }

    return () => clearInterval(interval)
  }, [status, timeLeft, mode, workDuration, breakDuration, saveSession, toast, selectedTask])

  // Update timer when durations change
  useEffect(() => {
    if (status === "idle") {
      setTimeLeft(mode === "work" ? workDuration * 60 : breakDuration * 60)
    }
  }, [workDuration, breakDuration, mode, status])

  return (
    <div className="max-w-md mx-auto">
      <Card className="text-center">
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2"
              >
                {mode === "work" ? (
                  <>
                    <Briefcase className="w-5 h-5 text-blue-600" />
                    Work Session
                  </>
                ) : (
                  <>
                    <Coffee className="w-5 h-5 text-green-600" />
                    Break Time
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <motion.div
            key={timeLeft}
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.1 }}
            className="text-6xl font-mono font-bold text-gray-900 dark:text-white"
          >
            {formatTime(timeLeft)}
          </motion.div>

          <div className="space-y-2">
            <Progress value={progress} className="h-3" />
            <p className="text-sm text-muted-foreground">{Math.round(progress)}% complete</p>
          </div>

          <div className="flex justify-center gap-3">
            {status === "idle" || status === "paused" ? (
              <Button onClick={startTimer} size="lg" className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                {status === "paused" ? "Resume" : "Start"}
              </Button>
            ) : (
              <Button onClick={pauseTimer} size="lg" variant="secondary" className="flex items-center gap-2">
                <Pause className="w-4 h-4" />
                Pause
              </Button>
            )}

            <Button onClick={resetTimer} size="lg" variant="outline" className="flex items-center gap-2 bg-transparent">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>

          <div className="flex justify-between items-center pt-4 border-t">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{completedSessions}</p>
              <p className="text-sm text-muted-foreground">Sessions Today</p>
            </div>
            <Button onClick={switchMode} variant="ghost" size="sm">
              Switch to {mode === "work" ? "Break" : "Work"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default PomodoroTimer
