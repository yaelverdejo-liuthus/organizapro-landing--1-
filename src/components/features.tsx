import { FeatureCard } from "@/components/feature-card"
import { Calendar, Users, Bell, BarChart3, Smartphone, Shield, Zap, Globe, Brain } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Calendar,
      title: "Calendario Inteligente",
      description:
        "Visualiza y gestiona todas tus actividades con vistas flexibles: día, semana, mes y agenda personalizada.",
      benefits: ["Sincronización automática", "Vistas personalizables", "Integración con calendarios externos"],
    },
    {
      icon: Users,
      title: "Listas Colaborativas",
      description:
        "Crea, comparte y gestiona listas de tareas con tu equipo en tiempo real con comentarios y asignaciones.",
      benefits: ["Colaboración en tiempo real", "Asignación de tareas", "Comentarios y menciones"],
    },
    {
      icon: Bell,
      title: "Recordatorios Potentes",
      description: "Sistema avanzado de notificaciones con múltiples canales y lógica inteligente de repetición.",
      benefits: ["Notificaciones multi-canal", "Repeticiones inteligentes", "Recordatorios contextuales"],
    },
    {
      icon: Brain,
      title: "IA Integrada",
      description: "Sugerencias inteligentes para optimizar tu tiempo y detectar patrones en tu productividad.",
      benefits: ["Sugerencias automáticas", "Análisis de patrones", "Optimización de tiempo"],
    },
    {
      icon: BarChart3,
      title: "Analytics Avanzados",
      description: "Métricas detalladas de productividad personal y de equipo con insights accionables.",
      benefits: ["Métricas de productividad", "Reportes personalizados", "Insights accionables"],
    },
    {
      icon: Smartphone,
      title: "Apps Nativas",
      description: "Experiencia completa en iOS y Android con sincronización instantánea y modo offline.",
      benefits: ["Apps nativas", "Sincronización instantánea", "Modo offline"],
    },
    {
      icon: Shield,
      title: "Seguridad Empresarial",
      description: "Cifrado end-to-end, cumplimiento GDPR y controles de acceso granulares para equipos.",
      benefits: ["Cifrado end-to-end", "Cumplimiento GDPR", "Controles de acceso"],
    },
    {
      icon: Globe,
      title: "Integraciones",
      description: "Conecta con más de 50 herramientas populares: Slack, Google Workspace, Microsoft 365 y más.",
      benefits: ["50+ integraciones", "API abierta", "Webhooks personalizados"],
    },
    {
      icon: Zap,
      title: "Automatizaciones",
      description: "Crea flujos de trabajo automáticos con triggers personalizados y acciones inteligentes.",
      benefits: ["Flujos automáticos", "Triggers personalizados", "Acciones inteligentes"],
    },
  ]

  return (
    <section id="features" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Todo lo que necesitas para <span className="text-primary">organizarte mejor</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Herramientas potentes diseñadas para personas y equipos que buscan productividad real, no solo más
            funciones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
