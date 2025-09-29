import { PricingCard } from "@/components/pricing-card"
import { Check } from "lucide-react"

export function Pricing() {
  const plans = [
    {
      name: "Personal",
      price: "Gratis",
      period: "para siempre",
      description: "Perfecto para uso personal y proyectos pequeños",
      features: [
        "Hasta 3 calendarios",
        "10 listas de tareas",
        "Recordatorios básicos",
        "App móvil",
        "Sincronización en la nube",
        "Soporte por email",
      ],
      cta: "Empezar gratis",
      popular: false,
    },
    {
      name: "Pro",
      price: "€9",
      period: "/mes",
      description: "Para profesionales que buscan máxima productividad",
      features: [
        "Calendarios ilimitados",
        "Listas colaborativas ilimitadas",
        "Recordatorios avanzados con IA",
        "Analytics de productividad",
        "Integraciones premium",
        "Automatizaciones",
        "Soporte prioritario",
        "Apps nativas iOS/Android",
      ],
      cta: "Prueba 14 días gratis",
      popular: true,
    },
    {
      name: "Equipos",
      price: "€19",
      period: "/usuario/mes",
      description: "Para equipos que necesitan colaboración avanzada",
      features: [
        "Todo de Pro",
        "Gestión de equipos",
        "Permisos granulares",
        "Analytics de equipo",
        "Integraciones empresariales",
        "SSO y seguridad avanzada",
        "Soporte dedicado",
        "Onboarding personalizado",
      ],
      cta: "Contactar ventas",
      popular: false,
    },
  ]

  return (
    <section id="pricing" className="scroll-mt-20 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Precios simples y <span className="text-primary">transparentes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Elige el plan que mejor se adapte a tus necesidades. Siempre puedes cambiar o cancelar cuando quieras.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            ¿Necesitas algo diferente? Tenemos planes personalizados para empresas grandes.
          </p>
          <div className="flex justify-center items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Check className="h-4 w-4 mr-2 text-accent" />
              Sin permanencia
            </div>
            <div className="flex items-center">
              <Check className="h-4 w-4 mr-2 text-accent" />
              Cancela cuando quieras
            </div>
            <div className="flex items-center">
              <Check className="h-4 w-4 mr-2 text-accent" />
              Soporte 24/7
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
