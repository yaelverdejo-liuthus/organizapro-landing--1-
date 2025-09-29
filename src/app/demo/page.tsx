import { CalendarDemo } from "@/components/calendar-demo"
import { ListsDemo } from "@/components/lists-demo"
import { RemindersHabitsDemo } from "@/components/reminders-habits-demo"
import { AgendaKanbanDemo } from "@/components/agenda-kanban-demo"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver al inicio
            </Button>
          </Link>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Demo Interactiva de <span className="text-primary">OrganizaPro</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Explora todas las funcionalidades principales de OrganizaPro. Todos los datos son simulados y puedes
            interactuar libremente.
          </p>
        </div>

        <Tabs defaultValue="calendar" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="calendar">Calendario</TabsTrigger>
            <TabsTrigger value="lists">Listas</TabsTrigger>
            <TabsTrigger value="reminders">Recordatorios</TabsTrigger>
            <TabsTrigger value="agenda">Agenda/Kanban</TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="mt-8">
            <CalendarDemo />
          </TabsContent>

          <TabsContent value="lists" className="mt-8">
            <ListsDemo />
          </TabsContent>

          <TabsContent value="reminders" className="mt-8">
            <RemindersHabitsDemo />
          </TabsContent>

          <TabsContent value="agenda" className="mt-8">
            <AgendaKanbanDemo />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
