import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  const footerSections = [
    {
      title: "Producto",
      links: [
        { href: "#features", label: "Características" },
        { href: "#pricing", label: "Precios" },
        { href: "/demo", label: "Demo" },
        { href: "/integraciones", label: "Integraciones" },
      ],
    },
    {
      title: "Empresa",
      links: [
        { href: "/sobre-nosotros", label: "Sobre nosotros" },
        { href: "/blog", label: "Blog" },
        { href: "/carreras", label: "Carreras" },
        { href: "/prensa", label: "Prensa" },
      ],
    },
    {
      title: "Soporte",
      links: [
        { href: "/ayuda", label: "Centro de ayuda" },
        { href: "/contacto", label: "Contacto" },
        { href: "/estado", label: "Estado del servicio" },
        { href: "/api", label: "API" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacidad", label: "Privacidad" },
        { href: "/terminos", label: "Términos" },
        { href: "/cookies", label: "Cookies" },
        { href: "/gdpr", label: "GDPR" },
      ],
    },
  ]

  return (
    <footer className="bg-muted/50 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="font-serif font-bold text-2xl text-primary mb-4 block">
              OrganizaPro
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              La herramienta definitiva para organizar tu vida personal y profesional sin fricción. Productividad real,
              no solo más funciones.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                hola@organizapro.com
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                +34 900 123 456
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Madrid, España
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">© 2025 OrganizaPro. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacidad" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Privacidad
            </Link>
            <Link href="/terminos" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Términos
            </Link>
            <Link href="/cookies" className="text-muted-foreground hover:text-primary text-sm transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
