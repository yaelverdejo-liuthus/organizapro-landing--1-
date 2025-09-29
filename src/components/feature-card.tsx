"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { LucideIcon } from "lucide-react"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  benefits: string[]
}

export function FeatureCard({ icon: Icon, title, description, benefits }: FeatureCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader>
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors duration-300 ${
            isHovered ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle className="font-serif text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">{description}</p>
        <div className="space-y-2">
          {benefits.map((benefit, index) => (
            <Badge key={index} variant="secondary" className="mr-2 mb-2">
              {benefit}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
