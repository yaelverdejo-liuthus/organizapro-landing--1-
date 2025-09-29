"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { User } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Trash2, LogOut } from "lucide-react"

interface AccountSettingsProps {
  user: User
}

export function AccountSettings({ user }: AccountSettingsProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const router = useRouter()

  const handleLogout = async () => {
    setIsLoggingOut(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  const handleDeleteAccount = async () => {
    const confirmation = prompt('Para eliminar tu cuenta, escribe "ELIMINAR" (en mayúsculas):')

    if (confirmation !== "ELIMINAR") {
      alert("Confirmación incorrecta. La cuenta no fue eliminada.")
      return
    }

    if (!confirm("¿Estás absolutamente seguro? Esta acción no se puede deshacer.")) {
      return
    }

    // Note: In a real app, you'd need a server-side function to delete the user
    // from auth.users as this can't be done from the client
    alert("Para eliminar tu cuenta, contacta al soporte técnico.")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuración de la Cuenta</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <h3 className="font-medium text-gray-900 dark:text-white mb-2">ID de Usuario</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-mono">{user.id}</p>
        </div>

        <div className="space-y-3">
          <Button onClick={handleLogout} disabled={isLoggingOut} variant="outline" className="w-full bg-transparent">
            <LogOut className="w-4 h-4 mr-2" />
            {isLoggingOut ? "Cerrando sesión..." : "Cerrar Sesión"}
          </Button>

          <Button onClick={handleDeleteAccount} variant="destructive" className="w-full">
            <Trash2 className="w-4 h-4 mr-2" />
            Eliminar Cuenta
          </Button>
        </div>

        <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <p className="text-sm text-red-800 dark:text-red-400">
            <strong>Advertencia:</strong> Eliminar tu cuenta eliminará permanentemente todos tus datos, incluyendo
            eventos, listas, tareas y recordatorios. Esta acción no se puede deshacer.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
