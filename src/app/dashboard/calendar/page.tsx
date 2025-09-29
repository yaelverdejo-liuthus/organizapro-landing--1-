import { createClient } from "@/lib/supabase/server"
import { CalendarView } from "@/components/calendar/calendar-view"
import { CreateEventDialog } from "@/components/calendar/create-event-dialog"

export default async function CalendarPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data: events } = await supabase
    .from("events")
    .select("*")
    .eq("user_id", user.id)
    .order("start_date", { ascending: true })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Calendario Inteligente</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Organiza y visualiza todos tus eventos</p>
        </div>
        <CreateEventDialog userId={user.id} />
      </div>

      <CalendarView events={events || []} userId={user.id} />
    </div>
  )
}
