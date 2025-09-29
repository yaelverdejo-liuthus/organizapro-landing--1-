"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface Profile {
  id: string
  email: string
  full_name: string | null
  created_at: string
  updated_at: string
}

interface ProfileSettingsProps {
  user: User
  profile: Profile | null
}

export function ProfileSettings({ user, profile }: ProfileSettingsProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [fullName, setFullName] = useState(profile?.full_name || user.user_metadata?.full_name || "")
  const router = useRouter()

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const supabase = createClient()

    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email!,
      full_name: fullName,
      updated_at: new Date().toISOString(),
    })

    if (!error) {
      router.refresh()
    }

    setIsLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Información del Perfil</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleUpdateProfile} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Correo Electrónico</label>
            <Input type="email" value={user.email || ""} disabled className="bg-gray-50 dark:bg-gray-800" />
            <p className="text-xs text-gray-500 mt-1">El correo electrónico no se puede cambiar</p>
          </div>

          <div>
            <label className="text-sm font-medium">Nombre Completo</label>
            <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Tu nombre completo" />
          </div>

          <div>
            <label className="text-sm font-medium">Fecha de Registro</label>
            <Input
              value={new Date(user.created_at).toLocaleDateString("es-ES")}
              disabled
              className="bg-gray-50 dark:bg-gray-800"
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Guardando..." : "Guardar Cambios"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
