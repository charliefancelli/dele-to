"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame, Home, Plus } from "lucide-react"
import Link from "next/link"

const notFoundMessages = [
  {
    title: "Pouf ! Disparue.",
    description: "Comme vos liens éphémères, cette page s’est autodétruite.",
    buttonText: "Retourner en lieu sûr →",
    emoji: "💨"
  },
  {
    title: "Ce lien a déjà brûlé.",
    description: "Nous vous montrerions bien la page, mais elle est déjà réduite en cendres numériques.",
    buttonText: "En générer un nouveau",
    emoji: "🔥"
  },
  {
    title: "Effacement terminé.",
    description: "Vous avez trouvé une 404 : la page a donc été effacée sans laisser de trace.",
    buttonText: "Annuler ? On plaisante.",
    emoji: "🗑️"
  },
  {
    title: "Lecture unique… déjà utilisée.",
    description: "Cette page ne devait être vue qu’une fois, et quelqu’un vous a devancé.",
    buttonText: "Recommencer",
    emoji: "⏳"
  },
  {
    title: "Fichier broyé.",
    description: "Nous avons vérifié trois fois. Plus de bits. Plus d’octets. Même plus de miettes.",
    buttonText: "Retourner sur DELE.TO",
    emoji: "🪓"
  },
  {
    title: "Cette page a expiré… il y a bien longtemps.",
    description: "Nous irions bien la chercher, mais elle repose quelque part dans le grand /dev/null céleste.",
    buttonText: "Trouver quelque chose d’encore vivant →",
    emoji: "⌛"
  },
  {
    title: "Votre requête a été broyée en toute sécurité.",
    description: "Félicitations, vous venez de tomber sur une suppression sécurisée de niveau 404.",
    buttonText: "Réessayer",
    emoji: "🗜️"
  },
  {
    title: "Séquence d’autodestruction terminée.",
    description: "Vous l’avez manquée. C’était grandiose. Il y avait des étincelles. Il y avait de la fumée.",
    buttonText: "Générer un nouveau lien",
    emoji: "💣"
  },
  {
    title: "Accès révoqué.",
    description: "Soit le lien a brûlé, soit il n’a jamais existé. Nous ne le dirons jamais.",
    buttonText: "Retourner à l’accueil",
    emoji: "🔒"
  },
  {
    title: "Effacée sans retour possible.",
    description: "Même une récupération de données par des experts n’y pourrait rien.",
    buttonText: "Repartir de zéro",
    emoji: "🧹"
  },
  {
    title: "Il ne reste que des cendres numériques.",
    description: "Les données ? Disparues. L’URL ? Disparue. Votre curiosité ? Toujours là.",
    buttonText: "Retourner sur DELE.TO",
    emoji: "🌫️"
  },
  {
    title: "Mission annulée.",
    description: "La page était là. Elle n’y est plus. Mission accomplie.",
    buttonText: "Relancer la mission",
    emoji: "🛰️"
  },
  {
    title: "Le lien est parti en fumée.",
    description: "Il était là il y a un instant… puis il a disparu plus vite que les promesses de votre fournisseur d’accès.",
    buttonText: "Retourner à la base",
    emoji: "💨"
  }
]

export default function NotFound() {
  const [currentMessage, setCurrentMessage] = useState(notFoundMessages[0])
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    // Show a random message
    const randomIndex = Math.floor(Math.random() * notFoundMessages.length)
    setCurrentMessage(notFoundMessages[randomIndex])
  }, [])



  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p>Chargement…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <Card className="text-center">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-red-600">
                <Flame className="w-12 h-12 text-white" />
              </div>
            </div>
            <div className="text-6xl mb-4">{currentMessage.emoji}</div>
            <CardTitle className="text-2xl mb-2 text-red-900">
              404 - {currentMessage.title}
            </CardTitle>
            <CardDescription className="text-lg text-red-700">
              {currentMessage.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-3">
              <Link href="/" className="w-full">
                <Button 
                  size="lg" 
                  className="w-full text-white hover:opacity-90 bg-red-600"
                >
                  <Home className="w-4 h-4 mr-2" />
                  {currentMessage.buttonText}
                </Button>
              </Link>
              
              <Link href="/create" className="w-full">
                <Button variant="outline" size="lg" className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Créer un partage
                </Button>
              </Link>
            </div>

            <div className="mt-8 p-4 rounded-lg bg-red-50 border border-red-600">
              <p className="text-sm text-red-700">
                <strong>Perdu ?</strong> Pas d’inquiétude, vos secrets sont toujours en sécurité.
                Cette page a simplement suivi la philosophie de DELE.TO : elle s’est autodétruite.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}