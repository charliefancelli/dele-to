"use client"

import { useState, useEffect } from "react"
import { Lightbulb, X } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export const securityTips = [
  {
    title: "Cloisonnez vos données",
    description: "Envoyez identifiants, mots de passe et adresses de serveurs dans des partages sécurisés distincts, pour limiter l’exposition si l’un d’eux est compromis."
  },
  {
    title: "Échelonnez vos envois",
    description: "Partagez les accès en plusieurs fois : l’identifiant d’abord, puis le mot de passe, puis les détails du serveur, avec des durées d’expiration différentes."
  },
  {
    title: "Multipliez les canaux",
    description: "Envoyez le lien sécurisé par un canal (e-mail) et prévenez le destinataire par un autre (SMS ou Slack)."
  },
  {
    title: "Adaptez la durée à la sensibilité",
    description: "Choisissez une expiration courte pour les mots de passe (15 minutes) et plus longue pour les informations moins sensibles, comme les identifiants."
  },
  {
    title: "Vérifiez avant de partager",
    description: "Confirmez l’identité du destinataire par un autre canal de communication avant d’envoyer un lien sécurisé."
  },
  {
    title: "Activez la destruction après lecture",
    description: "Limitez à 1 lecture les données très sensibles : le secret est détruit automatiquement après le premier accès."
  },
  {
    title: "Ajoutez un mot de passe",
    description: "Activez la protection par mot de passe pour les accès critiques : vous ajoutez une couche d’authentification."
  },
  {
    title: "Limitez la quantité d’informations",
    description: "Ne partagez que l’essentiel. Répartissez les accès complexes en éléments plus petits et isolés, sur plusieurs partages."
  },
  {
    title: "Donnez des titres explicites",
    description: "Ajoutez un titre descriptif, comme « Identifiant BDD - Prod » ou « Clé API - Staging », pour aider le destinataire à identifier le contenu sans risque."
  },
  {
    title: "Prévenez le destinataire",
    description: "Prévenez le destinataire dès que vous avez partagé un secret, pour qu’il le consulte avant l’expiration."
  },
  {
    title: "Évitez les réseaux exposés",
    description: "Créez et consultez vos partages sécurisés depuis un réseau de confiance, jamais depuis un Wi-Fi public ou un ordinateur partagé."
  },
  {
    title: "Effacez vos traces",
    description: "L’URL complète du partage contient le secret racine. Effacez-la de l’historique du navigateur et du presse-papiers après usage."
  },
  {
    title: "Séparez les facteurs d’authentification",
    description: "Pour une authentification à plusieurs facteurs, partagez les mots de passe et les codes de secours 2FA dans des partages distincts, envoyés à des moments différents."
  },
  {
    title: "Divulguez progressivement",
    description: "Partagez d’abord les informations d’accès générales, puis les accès précis une fois que le destinataire a confirmé avoir reçu la première partie."
  }
]

export function SecurityTips() {
  const [currentTip, setCurrentTip] = useState<typeof securityTips[0] | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Show a random tip after a delay
    const timer = setTimeout(() => {
      // Use a deterministic approach to avoid hydration mismatch
      const randomIndex = Math.floor(Math.random() * securityTips.length)
      const randomTip = securityTips[randomIndex]
      setCurrentTip(randomTip)
      setIsVisible(true)
    }, 200) // Show after 0.2 seconds

    return () => clearTimeout(timer)
  }, [])

  const getNewTip = () => {
    const randomTip = securityTips[Math.floor(Math.random() * securityTips.length)]
    setCurrentTip(randomTip)
  }

  const dismissTip = () => {
    setIsVisible(false)
  }

  if (!isVisible || !currentTip) {
    return null
  }

  return (
    <Alert className="mb-4 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 py-3">
      <div className="flex items-start gap-2">
        <Lightbulb className="h-4 w-4 mt-0.5 flex-shrink-0 text-gray-600 dark:text-gray-400" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-xs text-gray-800 dark:text-gray-200">Conseil de sécurité : {currentTip.title}</h4>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={getNewTip}
                className="h-5 px-1 text-xs hover:opacity-80 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Autre conseil
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={dismissTip}
                className="h-5 w-5 p-0 hover:opacity-80 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </Button>
            </div>
          </div>
          <AlertDescription className="text-xs mt-0.5 text-gray-700 dark:text-gray-300 leading-tight">
            {currentTip.description}
          </AlertDescription>
        </div>
      </div>
    </Alert>
  )
}