"use client"

import { useState } from "react"
import type { User } from "@supabase/supabase-js"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { LogOut, Timer, BarChart3, Settings, CheckSquare, Plus } from "lucide-react"
import { motion } from "framer-motion"
import PomodoroTimer from "@/components/pomodoro-timer"
import Dashboard from "@/components/dashboard"
import SettingsPanel from "@/components/settings"
import TaskTable from "@/components/task-table"
import TaskForm from "@/components/task-form"
import { signOut } from "@/lib/actions"

interface Task {
  id: string
  title: string
  description: string | null
  status: "pending" | "in-progress" | "completed"
  sessions_completed: number
  created_at: string
  updated_at: string
}

interface PomodoroAppProps {
  user: User
}

export default function PomodoroApp({ user }: PomodoroAppProps) {
  const [activeTab, setActiveTab] = useState("timer")
  const [workDuration, setWorkDuration] = useState(25)
  const [breakDuration, setBreakDuration] = useState(5)

  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [taskTableKey, setTaskTableKey] = useState(0) // For refreshing task table

  const handleTaskSelect = (task: Task) => {
    setSelectedTask(task)
  }

  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setShowTaskForm(true)
  }

  const handleCreateTask = () => {
    setEditingTask(null)
    setShowTaskForm(true)
  }

  const handleTaskCreated = () => {
    setShowTaskForm(false)
    setTaskTableKey((prev) => prev + 1) // Refresh task table
  }

  const handleTaskUpdated = () => {
    setShowTaskForm(false)
    setEditingTask(null)
    setTaskTableKey((prev) => prev + 1) // Refresh task table
    // Update selected task if it was the one being edited
    if (selectedTask && editingTask && selectedTask.id === editingTask.id) {
      setSelectedTask(null) // Will be reselected from updated table
    }
  }

  const handleCancelTaskForm = () => {
    setShowTaskForm(false)
    setEditingTask(null)
  }

  const handleSessionCompleted = async (taskId: string) => {
    // Increment sessions_completed for the selected task
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessions_completed: (selectedTask?.sessions_completed || 0) + 1,
        }),
      })

      if (response.ok) {
        const updatedTask = await response.json()
        setSelectedTask(updatedTask)
        setTaskTableKey((prev) => prev + 1) // Refresh task table
      }
    } catch (error) {
      console.error("Failed to update task sessions:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-8"
        >
          <div className="flex items-center gap-3">
            <Timer className="h-8 w-8 text-red-500" />
            <h1 className="text-3xl font-bold text-gray-800">Pomodoro Timer</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome, {user.email}</span>
            <form action={signOut}>
              <Button type="submit" variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </form>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="timer" className="flex items-center gap-2">
                <Timer className="h-4 w-4" />
                Timer
              </TabsTrigger>
              <TabsTrigger value="tasks" className="flex items-center gap-2">
                <CheckSquare className="h-4 w-4" />
                Tasks
              </TabsTrigger>
              <TabsTrigger value="dashboard" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="timer">
              <div className="space-y-6">
                {selectedTask && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900">Working on:</h3>
                        <p className="text-lg font-medium text-blue-600">{selectedTask.title}</p>
                        {selectedTask.description && (
                          <p className="text-sm text-gray-600 mt-1">{selectedTask.description}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Sessions completed</p>
                        <p className="text-2xl font-bold text-green-600">{selectedTask.sessions_completed}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                <PomodoroTimer
                  userId={user.id}
                  workDuration={workDuration}
                  breakDuration={breakDuration}
                  selectedTask={selectedTask}
                  onSessionCompleted={handleSessionCompleted}
                />

                {!selectedTask && (
                  <div className="text-center py-4">
                    <p className="text-gray-600 mb-4">Select a task to track your Pomodoro sessions</p>
                    <Button onClick={() => setActiveTab("tasks")} variant="outline">
                      <CheckSquare className="h-4 w-4 mr-2" />
                      Go to Tasks
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="tasks">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-800">Task Management</h2>
                  <Button onClick={handleCreateTask} className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    New Task
                  </Button>
                </div>

                {showTaskForm && (
                  <TaskForm
                    task={editingTask}
                    onTaskCreated={handleTaskCreated}
                    onTaskUpdated={handleTaskUpdated}
                    onCancel={handleCancelTaskForm}
                    isOpen={showTaskForm}
                  />
                )}

                <TaskTable
                  key={taskTableKey}
                  onEditTask={handleEditTask}
                  onSelectTask={handleTaskSelect}
                  selectedTaskId={selectedTask?.id}
                />
              </div>
            </TabsContent>

            <TabsContent value="dashboard">
              <Dashboard userId={user.id} />
            </TabsContent>

            <TabsContent value="settings">
              <SettingsPanel
                workDuration={workDuration}
                breakDuration={breakDuration}
                onWorkDurationChange={setWorkDuration}
                onBreakDurationChange={setBreakDuration}
              />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
