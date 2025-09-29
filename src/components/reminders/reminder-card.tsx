"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, CheckCircle, Circle, Clock } from "lucide-react"
import { format, isPast, isToday, isTomorrow } from "date-fns"
import { es } from "date-fns/locale"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface Reminder {
  id: string
  title: string
  description: string | null
  reminder_date: string
  completed: boolean
  created_at: string
}

interface ReminderCardProps {
  reminder: Reminder
  userId: string
}

export function ReminderCard({ reminder, userId }: ReminderCardProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [isToggling, setIsToggling] = useState(false)

  const reminderDate = new Date(reminder.reminder_date)
  const isOverdue = isPast(reminderDate) && !reminder.completed
  const isDueToday = isToday(reminderDate)
  const isDueTomorrow = isTomorrow(reminderDate)

  const getDateBadge = () => {
    if (reminder.completed) {
      return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Completado</Badge>
    }
    if (isOverdue) {
      return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">Vencido</Badge>
    }
    if (isDueToday) {
      return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">Hoy</Badge>
    }
    if (isDueTomorrow) {
      return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">Mañana</Badge>
    }
    return <Badge variant="secondary">Próximo</Badge>
  }

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de que quieres eliminar este recordatorio?")) return

    setIsDeleting(true)
    const supabase = createClient()

    const { error } = await supabase.from("reminders").delete().eq("id", reminder.id).eq("user_id", userId)

    if (!error) {
      router.refresh()
    }
    setIsDeleting(false)
  }

  const handleToggleComplete = async () => {
    setIsToggling(true)
    const supabase = createClient()

    const { error } = await supabase
      .from("reminders")
      .update({ completed: !reminder.completed })
      .eq("id", reminder.id)
      .eq("user_id", userId)

    if (!error) {
      router.refresh()
    }
    setIsToggling(false)
  }

  return (
    <Card
      className={`${isOverdue ? "border-red-200 bg-red-50 dark:bg-red-900/10" : ""} ${reminder.completed ? "opacity-75" : ""}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <button onClick={handleToggleComplete} disabled={isToggling} className="flex-shrink-0 mt-1">
              {reminder.completed ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400 hover:text-gray-600" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <h3
                className={`font-medium ${
                  reminder.completed ? "line-through text-gray-500" : "text-gray-900 dark:text-white"
                }`}
              >
                {reminder.title}
              </h3>
              {reminder.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{reminder.description}</p>
              )}
              <div className="flex items-center space-x-2 mt-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {format(reminderDate, "PPP 'a las' HH:mm", { locale: es })}
                </span>
                {getDateBadge()}
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 ml-2"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
