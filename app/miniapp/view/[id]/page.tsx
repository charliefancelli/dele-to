"use client"

import { useEffect } from "react"
import { sdk } from '@farcaster/miniapp-sdk'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Key } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function MiniAppViewPage() {
  // Next 15 : `params` est une promesse côté page ; dans un composant client on lit le segment avec useParams().
  const params = useParams<{ id: string }>()
  useEffect(() => {
    const initializeMiniApp = async () => {
      try {
        await sdk.actions.ready()
      } catch (error) {
        console.error("Failed to initialize MiniApp SDK:", error)
      }
    }

    initializeMiniApp()
  }, [])

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-2xl py-8">
        <div className="mb-6">
          <Link href="/miniapp">
            <Button variant="ghost">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retourner à l’accueil de la MiniApp
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Consulter un partage sécurisé</CardTitle>
            <CardDescription>
              Accédez au contenu chiffré, avec un déchiffrement AES-256 dans votre navigateur
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <Alert>
                <Key className="w-4 h-4" />
                <AlertDescription>
                  <strong>Mode MiniApp :</strong> le contenu est déchiffré dans votre navigateur.
                  Le serveur n’a jamais accès à vos clés de chiffrement ni à vos données en clair.
                </AlertDescription>
              </Alert>
              
              <div className="text-center">
                <p className="text-gray-600 mb-4">
                  Identifiant du partage : <code className="bg-gray-100 px-2 py-1 rounded">{params.id}</code>
                </p>
                <p className="text-gray-600">
                  Ceci est une version simplifiée pour la MiniApp Farcaster.
                  Rendez-vous sur le site complet pour toutes les fonctionnalités.
                </p>
                <Link href={`/view/${params.id}`} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="mt-2">
                    Ouvrir la version complète
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}