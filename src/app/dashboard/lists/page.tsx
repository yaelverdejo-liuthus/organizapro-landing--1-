import { createClient } from "@/lib/supabase/server"
import { CreateListDialog } from "@/components/lists/create-list-dialog"
import { ListCard } from "@/components/lists/list-card"

export default async function ListsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data: lists } = await supabase
    .from("lists")
    .select(`
      *,
      tasks (
        id,
        title,
        completed,
        priority,
        due_date,
        created_at
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Listas de Tareas</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Organiza tus tareas en listas personalizadas</p>
        </div>
        <CreateListDialog userId={user.id} />
      </div>

      {lists && lists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lists.map((list) => (
            <ListCard key={list.id} list={list} userId={user.id} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">No tienes listas creadas aún</p>
          <CreateListDialog userId={user.id} />
        </div>
      )}
    </div>
  )
}
