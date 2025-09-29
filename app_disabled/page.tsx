"use client"

import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { CalendarDemo } from "@/components/calendar-demo"
import { AgendaKanbanDemo } from "@/components/agenda-kanban-demo"
import { ListsDemo } from "@/components/lists-demo"
import { RemindersHabitsDemo } from "@/components/reminders-habits-demo"
import { Pricing } from "@/components/pricing"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/toaster"

export default function SyntheticV0PageForDeployment() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex flex-col gap-20 pt-16">
        <Hero />
        <Features />
        <section id="product" className="scroll-mt-20 bg-background py-20">
          <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                Una plataforma disenada para equipos modernos
              </h2>
              <p className="mt-4 text-xl text-muted-foreground">
                Descubre como OrganizaPro conecta calendario, listas y recordatorios en un solo flujo de trabajo.
              </p>
            </div>
            <div className="space-y-16">
              <CalendarDemo />
              <AgendaKanbanDemo />
              <ListsDemo />
              <RemindersHabitsDemo />
            </div>
          </div>
        </section>
        <Pricing />
      </main>
      <Footer />
      <Toaster />
    </div>
  )
}
