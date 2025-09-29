import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import Link from "next/link"

interface PricingCardProps {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  popular: boolean
}

export function PricingCard({ name, price, period, description, features, cta, popular }: PricingCardProps) {
  return (
    <Card className={`relative h-full ${popular ? "border-primary shadow-lg scale-105" : ""}`}>
      {popular && <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">Más popular</Badge>}

      <CardHeader className="text-center pb-8">
        <CardTitle className="font-serif text-2xl mb-2">{name}</CardTitle>
        <div className="mb-4">
          <span className="text-4xl font-bold text-foreground">{price}</span>
          <span className="text-muted-foreground">{period}</span>
        </div>
        <p className="text-muted-foreground">{description}</p>
      </CardHeader>

      <CardContent className="pt-0">
        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="h-5 w-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <Link href="/demo" className="block">
          <Button className="w-full" variant={popular ? "default" : "outline"} size="lg">
            {cta}
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
