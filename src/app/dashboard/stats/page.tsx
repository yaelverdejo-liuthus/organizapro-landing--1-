import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, TrendingUp, Calendar, CheckSquare, Bell, Target } from "lucide-react"

export default async function StatsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  // Get comprehensive stats
  const [
    { count: totalEvents },
    { count: totalLists },
    { count: totalTasks },
    { count: completedTasks },
    { count: totalReminders },
    { count: completedReminders },
    { data: recentActivity },
  ] = await Promise.all([
    supabase.from("events").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("lists").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("tasks").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("tasks").select("*", { count: "exact", head: true }).eq("user_id", user.id).eq("completed", true),
    supabase.from("reminders").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("reminders").select("*", { count: "exact", head: true }).eq("user_id", user.id).eq("completed", true),
    supabase
      .from("tasks")
      .select("created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(30),
  ])

  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  const reminderCompletionRate = totalReminders > 0 ? Math.round((completedReminders / totalReminders) * 100) : 0

  // Calculate productivity score
  const productivityScore = Math.round(
    taskCompletionRate * 0.4 + reminderCompletionRate * 0.3 + Math.min(totalEvents / 10, 1) * 100 * 0.3,
  )

  const stats = [
    {
      title: "Eventos Creados",
      value: totalEvents || 0,
      icon: Calendar,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      title: "Listas de Tareas",
      value: totalLists || 0,
      icon: CheckSquare,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
    },
    {
      title: "Tareas Totales",
      value: totalTasks || 0,
      icon: Target,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
    {
      title: "Recordatorios",
      value: totalReminders || 0,
      icon: Bell,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Estadísticas</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Analiza tu productividad y progreso</p>
      </div>

      {/* Overview Stats */}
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
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <span>Tasa de Completado de Tareas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{taskCompletionRate}%</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {completedTasks} de {totalTasks} tareas completadas
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${taskCompletionRate}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-orange-600" />
              <span>Recordatorios Completados</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{reminderCompletionRate}%</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {completedReminders} de {totalReminders} recordatorios completados
            </p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
              <div
                className="bg-orange-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${reminderCompletionRate}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              <span>Puntuación de Productividad</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{productivityScore}/100</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Basado en tu actividad general</p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${productivityScore}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Resumen de Actividad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Tareas pendientes</span>
                <span className="font-semibold">{(totalTasks || 0) - (completedTasks || 0)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Recordatorios activos</span>
                <span className="font-semibold">{(totalReminders || 0) - (completedReminders || 0)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Listas creadas</span>
                <span className="font-semibold">{totalLists || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Eventos programados</span>
                <span className="font-semibold">{totalEvents || 0}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Consejos de Productividad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {taskCompletionRate < 50 && (
                <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <p className="text-sm text-yellow-800 dark:text-yellow-400">
                    💡 Intenta completar más tareas para mejorar tu productividad
                  </p>
                </div>
              )}
              {totalLists === 0 && (
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-400">
                    📝 Crea listas para organizar mejor tus tareas
                  </p>
                </div>
              )}
              {totalEvents === 0 && (
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <p className="text-sm text-green-800 dark:text-green-400">
                    📅 Programa eventos en tu calendario para una mejor planificación
                  </p>
                </div>
              )}
              {productivityScore >= 80 && (
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <p className="text-sm text-purple-800 dark:text-purple-400">
                    🎉 ¡Excelente trabajo! Mantienes un alto nivel de productividad
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
