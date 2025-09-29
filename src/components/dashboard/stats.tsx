import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, CheckSquare, Bell, TrendingUp } from "lucide-react"

interface DashboardStatsProps {
  eventsCount: number
  listsCount: number
  tasksCount: number
  completedTasksCount: number
  remindersCount: number
}

export function DashboardStats({
  eventsCount,
  listsCount,
  tasksCount,
  completedTasksCount,
  remindersCount,
}: DashboardStatsProps) {
  const completionRate = tasksCount > 0 ? Math.round((completedTasksCount / tasksCount) * 100) : 0

  const stats = [
    {
      title: "Eventos del Calendario",
      value: eventsCount,
      icon: Calendar,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "Listas Creadas",
      value: listsCount,
      icon: CheckSquare,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
    },
    {
      title: "Tareas Totales",
      value: tasksCount,
      icon: CheckSquare,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
    {
      title: "Recordatorios Activos",
      value: remindersCount,
      icon: Bell,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
          </CardContent>
        </Card>
      ))}

      {tasksCount > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Tasa de Completado</CardTitle>
            <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/20">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{completionRate}%</div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              {completedTasksCount} de {tasksCount} tareas
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
