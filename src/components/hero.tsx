"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { EmailForm } from "@/components/email-form"
import { Badge } from "@/components/ui/badge"
import { Calendar, Users, Bell, ArrowRight } from "lucide-react"

export function Hero() {
  const [showEmailForm, setShowEmailForm] = useState(false)

  return (
    <section id="hero" className="scroll-mt-20 pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            🚀 Nuevo: Integración con IA para sugerencias inteligentes
          </Badge>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up">
            Organiza tu vida <span className="text-primary">sin fricción</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in-up">
            Calendario inteligente, listas colaborativas y recordatorios potentes en un solo lugar. La herramienta
            definitiva para personas y equipos que buscan productividad real.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in-up">
            <Link href="/auth/register">
              <Button size="lg" className="text-lg px-8 py-3">
                Empieza gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-3 bg-transparent"
              onClick={() => setShowEmailForm(true)}
            >
              Ver demo
            </Button>
          </div>

          <div className="flex justify-center items-center space-x-8 text-sm text-muted-foreground mb-16">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2 text-primary" />
              Calendario inteligente
            </div>
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2 text-accent" />
              Colaboración en tiempo real
            </div>
            <div className="flex items-center">
              <Bell className="h-4 w-4 mr-2 text-primary" />
              Recordatorios potentes
            </div>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl -z-10"></div>
            <Image
              src="/organizapro-dashboard-interface-with-calendar-and-.jpg"
              alt="OrganizaPro Dashboard - Interfaz principal con calendario y tareas"
              width={1000}
              height={600}
              className="rounded-lg shadow-2xl border animate-fade-in-up"
              priority
            />
          </div>
        </div>
      </div>

      <EmailForm isOpen={showEmailForm} onClose={() => setShowEmailForm(false)} />
    </section>
  )
}
