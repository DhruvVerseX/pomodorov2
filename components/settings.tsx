"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Clock, Coffee, Trash2 } from "lucide-react"
import { motion } from "framer-motion"
import { useToast } from "@/hooks/use-toast"

interface SettingsProps {
  workDuration: number
  breakDuration: number
  onWorkDurationChange: (value: number) => void
  onBreakDurationChange: (value: number) => void
}

export function Settings({ workDuration, breakDuration, onWorkDurationChange, onBreakDurationChange }: SettingsProps) {
  const { toast } = useToast()

  const clearAllData = () => {
    localStorage.removeItem("pomodoro_sessions")
    toast({
      title: "Data cleared",
      description: "All session data has been removed.",
    })
    // Trigger a storage event to update other components
    window.dispatchEvent(new Event("storage"))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Timer Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="work-duration" className="text-base font-medium">
                Work Session Duration: {workDuration} minutes
              </Label>
              <Slider
                id="work-duration"
                min={15}
                max={60}
                step={5}
                value={[workDuration]}
                onValueChange={(value) => onWorkDurationChange(value[0])}
                className="w-full"
              />
              <p className="text-sm text-muted-foreground">Recommended: 25 minutes (classic Pomodoro)</p>
            </div>

            <Separator />

            <div className="space-y-3">
              <Label htmlFor="break-duration" className="text-base font-medium flex items-center gap-2">
                <Coffee className="w-4 h-4" />
                Break Duration: {breakDuration} minutes
              </Label>
              <Slider
                id="break-duration"
                min={5}
                max={30}
                step={5}
                value={[breakDuration]}
                onValueChange={(value) => onBreakDurationChange(value[0])}
                className="w-full"
              />
              <p className="text-sm text-muted-foreground">Recommended: 5 minutes for short breaks</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-red-600">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Clear All Data</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  This will permanently delete all your session history and statistics.
                </p>
                <Button variant="destructive" onClick={clearAllData} className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  Clear All Data
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>About Pomodoro Technique</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              The Pomodoro Technique is a time management method that uses a timer to break work into intervals,
              traditionally 25 minutes in length, separated by short breaks.
            </p>
            <div className="space-y-2">
              <h4 className="font-medium">How it works:</h4>
              <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                <li>• Choose a task to work on</li>
                <li>• Set the timer for 25 minutes</li>
                <li>• Work on the task until the timer rings</li>
                <li>• Take a short 5-minute break</li>
                <li>• Repeat the cycle</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Settings
