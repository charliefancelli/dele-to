"use client"

import { useEffect } from "react"

const funnyMessages = [
    "🕵️ Tiens, tiens, tiens… qu’avons-nous là ? Un développeur curieux !",
    "🤖 Bip boup ! Vous avez trouvé la zone secrète des développeurs. Voici un cookie : 🍪",
    "🔍 Vous cherchez des bugs ? Le seul bug ici, c’est votre curiosité ! 🐛",
    "👨‍💻 Ah, un confrère détective du code ! Circulez, il n’y a rien à voir… ou restez, je ne suis pas votre chef.",
    "🎭 Bienvenue au théâtre de la console ! À l’affiche aujourd’hui : « Beaucoup de bruit pour rien »",
    "🚀 Houston, nous avons un… développeur dans la console ! Tous les systèmes sont nominaux.",
    "🧙‍♂️ Vous avez découvert l’art ancestral du F12 ! Votre niveau de magie : apprenti",
    "🎪 Approchez, approchez ! Voici le plus grand spectacle du monde : le cirque de la console ! 🎪",
    "🕴️ Ici l’agent Smith. Vous avez pris la pilule rouge, n’est-ce pas ?",
    "🦄 Félicitations ! Vous avez trouvé la licorne légendaire de la console ! Faites un vœu ! ✨",
    "🍕 Livraison de pizza ! Ah non, mauvaise fenêtre. Ce n’est que la console.",
    "🎮 Succès déverrouillé : explorateur de console ! +10 XP développeur",
    "🔮 La boule de cristal de la console révèle… absolument rien d’intéressant.",
    "🎯 Dans le mille ! Vous avez touché la cible des développeurs. Votre lot : ce message.",
    "🎨 Bienvenue à la galerie d’art de la console ! Exposition du jour : « Le vide en JavaScript »",
    "🏴‍☠️ Ohé, moussaillon ! Vous avez trouvé le coffre au trésor des développeurs. Le trésor, c’est… le savoir !",
    "🎪 Mesdames et messieurs, voici l’incroyable magicien de la console ! *sort un lapin du chapeau* 🐰",
    "🌮 Trouver la console, ça ne manque pas de piquant ! Vous l’avez ? Taco… piquant… Bon, je sors.",
    "🎸 *joue de la air guitar* Bienvenue au concert rock de la console ! Le groupe reste… silencieux.",
    "🦸‍♂️ Un grand pouvoir sur la console implique de grandes responsabilités. Utilisez-le avec sagesse, jeune padawan."
]

export function ConsoleMessage() {
    useEffect(() => {
        // Only run on client side
        if (typeof window === 'undefined') return

        // Add a small delay to make it feel more natural
        const timer = setTimeout(() => {
            const randomMessage = funnyMessages[Math.floor(Math.random() * funnyMessages.length)]

            console.log(`%c${randomMessage}`, 'color: #3b82f6; font-size: 14px; font-weight: bold; padding: 8px;')
            console.log('%cDELE.TO - Conçu avec ❤️ par Ardd', 'color: #6b7280; font-size: 12px;')

            // Add some ASCII art for extra fun
            console.log(`
   ____                           ____  _                     
  / ___|  ___  ___ _   _ _ __ ___ / ___|| |__   __ _ _ __ ___ 
  \\___ \\ / _ \\/ __| | | | '__/ _ \\\\___ \\| '_ \\ / _\` | '__/ _ \\
   ___) |  __/ (__| |_| | | |  __/ ___) | | | | (_| | | |  __/
  |____/ \\___|\\___|\\__,_|_|  \\___|____/|_| |_|\\__,_|_|  \\___|
      `)
        }, 1000)

        return () => clearTimeout(timer)
    }, [])

    return null // This component doesn't render anything
}