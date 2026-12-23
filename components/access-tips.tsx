"use client"

import { useState, useEffect } from "react"
import { Lightbulb, X } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export const accessTips = [
    {
        title: "Vérifiez l’expéditeur",
        description: "Avant d’ouvrir ce lien, confirmez par un autre canal de communication qu’il provient d’une source de confiance."
    },
    {
        title: "Utilisez un environnement sûr",
        description: "Ouvrez les partages sensibles depuis un appareil personnel et un réseau de confiance, jamais depuis un ordinateur ou un Wi-Fi public."
    },
    {
        title: "Effacez vos traces",
        description: "Après la lecture, videz l’historique du navigateur et le presse-papiers pour ne laisser aucune trace du secret racine."
    },
    {
        title: "Ne tardez pas",
        description: "Consultez le contenu rapidement : sa durée de vie peut être courte ou son nombre de lectures limité."
    },
    {
        title: "Ne partagez pas le lien",
        description: "L’URL complète contient le secret racine. Ne la transférez à personne et ne la publiez nulle part."
    },
    {
        title: "Conservez en lieu sûr",
        description: "Si vous devez conserver le contenu, utilisez un gestionnaire de mots de passe ou un stockage chiffré, pas un fichier texte en clair."
    },
    {
        title: "Attention à l’hameçonnage",
        description: "Vérifiez que le domaine correspond bien à l’instance DELE.TO attendue. Des attaquants peuvent créer des copies trompeuses."
    },
    {
        title: "Accès unique",
        description: "De nombreux partages sont « détruits après lecture » : ils disparaissent définitivement une fois consultés."
    }
]

export function AccessTips() {
    const [currentTip, setCurrentTip] = useState<typeof accessTips[0] | null>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        // Show a random tip after a short delay
        const timer = setTimeout(() => {
            // Use a deterministic approach to avoid hydration mismatch
            const randomIndex = Math.floor(Math.random() * accessTips.length)
            const randomTip = accessTips[randomIndex]
            setCurrentTip(randomTip)
            setIsVisible(true)
        }, 200) // Show after 0.2 seconds

        return () => clearTimeout(timer)
    }, [])

    const getNewTip = () => {
        const randomIndex = Math.floor(Math.random() * accessTips.length)
        const randomTip = accessTips[randomIndex]
        setCurrentTip(randomTip)
    }

    const dismissTip = () => {
        setIsVisible(false)
    }

    if (!isVisible || !currentTip) {
        return null
    }

    return (
        <Alert className="mb-6 border-red-600 bg-red-50">
            <div className="flex items-start gap-3">
                <Lightbulb className="h-5 w-5 mt-0.5 flex-shrink-0 text-red-600" />
                <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-sm text-red-900">💡 Conseil d’accès : {currentTip.title}</h4>
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={getNewTip}
                                className="h-6 px-2 text-xs hover:opacity-80 text-red-600"
                                aria-label="Afficher un autre conseil d’accès"
                            >
                                Autre conseil
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={dismissTip}
                                className="h-6 w-6 p-0 hover:opacity-80 text-red-600"
                                aria-label="Masquer le conseil"
                                title="Masquer le conseil"
                            >
                                <X className="h-3 w-3" aria-hidden="true" />
                            </Button>
                        </div>
                    </div>
                    <AlertDescription className="text-sm mt-1 text-red-700">
                        {currentTip.description}
                    </AlertDescription>
                </div>
            </div>
        </Alert>
    )
}