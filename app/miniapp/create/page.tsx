"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Key } from "lucide-react"
import Link from "next/link"
import { FarcasterReady } from "@/components/farcaster-ready"

export default function MiniAppCreatePage() {

  return (
    <>
      <FarcasterReady />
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
            <CardTitle>Créer un partage sécurisé</CardTitle>
            <CardDescription>
              Chiffrez et partagez des informations sensibles, avec un chiffrement AES-256 dans votre navigateur
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <Alert>
                <Key className="w-4 h-4" />
                <AlertDescription>
                  <strong>Mode MiniApp :</strong> vos données sont chiffrées en AES-256 dans votre navigateur.
                  La clé de chiffrement est intégrée à l’URL du partage et n’est jamais envoyée à nos serveurs.
                </AlertDescription>
              </Alert>
              
              <div className="text-center">
                <p className="text-gray-600">
                  Ceci est une version simplifiée pour la MiniApp Farcaster.
                  Rendez-vous sur le site complet pour les fonctions avancées.
                </p>
                <Link href="/create" target="_blank" rel="noopener noreferrer">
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
    </>
  )
}