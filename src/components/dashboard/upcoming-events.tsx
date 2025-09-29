import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface UpcomingEventsProps {
  userId: string
}

export async function UpcomingEvents({ userId }: UpcomingEventsProps) {
  const supabase = await createClient()

  const { data: events } = await supabase
    .from("events")
    .select("*")
    .eq("user_id", userId)
    .gte("start_date", new Date().toISOString())
    .order("start_date", { ascending: true })
    .limit(5)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="w-5 h-5" />
          <span>Próximos Eventos</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {events && events.length > 0 ? (
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: event.color }} />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">{event.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {format(new Date(event.start_date), "PPP 'a las' HH:mm", { locale: es })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 dark:text-gray-400 text-center py-8">No tienes eventos próximos</p>
        )}
      </CardContent>
    </Card>
  )
}
