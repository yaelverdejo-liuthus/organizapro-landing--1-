import { createClient } from "@/lib/supabase/server"
import { CreateReminderDialog } from "@/components/reminders/create-reminder-dialog"
import { ReminderCard } from "@/components/reminders/reminder-card"

export default async function RemindersPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data: reminders } = await supabase
    .from("reminders")
    .select("*")
    .eq("user_id", user.id)
    .order("reminder_date", { ascending: true })

  const activeReminders = reminders?.filter((r) => !r.completed) || []
  const completedReminders = reminders?.filter((r) => r.completed) || []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Recordatorios</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Nunca olvides las cosas importantes</p>
        </div>
        <CreateReminderDialog userId={user.id} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recordatorios Activos ({activeReminders.length})
          </h2>
          {activeReminders.length > 0 ? (
            <div className="space-y-4">
              {activeReminders.map((reminder) => (
                <ReminderCard key={reminder.id} reminder={reminder} userId={user.id} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">No tienes recordatorios activos</p>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Completados ({completedReminders.length})
          </h2>
          {completedReminders.length > 0 ? (
            <div className="space-y-4">
              {completedReminders.map((reminder) => (
                <ReminderCard key={reminder.id} reminder={reminder} userId={user.id} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <p className="text-gray-600 dark:text-gray-400">No tienes recordatorios completados</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
