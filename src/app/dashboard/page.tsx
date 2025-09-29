import { createClient } from "@/lib/supabase/server"
import { DashboardStats } from "@/components/dashboard/stats"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { UpcomingEvents } from "@/components/dashboard/upcoming-events"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  // Get user stats
  const [
    { count: eventsCount },
    { count: listsCount },
    { count: tasksCount },
    { count: remindersCount },
    { count: completedTasksCount },
  ] = await Promise.all([
    supabase.from("events").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("lists").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("tasks").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("reminders").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("tasks").select("*", { count: "exact", head: true }).eq("user_id", user.id).eq("completed", true),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Panel de Control</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Bienvenido de vuelta. Aquí tienes un resumen de tu actividad.
        </p>
      </div>

      <DashboardStats
        eventsCount={eventsCount || 0}
        listsCount={listsCount || 0}
        tasksCount={tasksCount || 0}
        completedTasksCount={completedTasksCount || 0}
        remindersCount={remindersCount || 0}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UpcomingEvents userId={user.id} />
        <RecentActivity userId={user.id} />
      </div>
    </div>
  )
}
