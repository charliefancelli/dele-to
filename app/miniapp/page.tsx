"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame, Clock, Lock, Key, Server } from "lucide-react"
import Link from "next/link"
import { SecurityTips } from "@/components/security-tips"
import { FarcasterReady } from "@/components/farcaster-ready"

export default function MiniAppPage() {

    return (
        <>
            <FarcasterReady />
            <div className="min-h-screen">
                <div className="container mx-auto px-4 py-16">
                    <div className="text-center mb-16">
                        <div className="flex justify-center mb-6">
                            <div className="p-3 rounded-full" style={{ backgroundColor: '#D2461E' }}>
                                <Flame className="w-8 h-8 text-white" />
                            </div>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">DELE.TO</h1>
                        <p className="text-sm text-gray-500 italic mb-6">Du latin dēlētō : « effacer, détruire ».</p>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                            Partagez vos identifiants et secrets sensibles en toute sécurité : chiffrement AES-256 dans votre
                            navigateur, architecture zéro connaissance et autodestruction automatique.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Link href="/create">
                                <Button size="lg" style={{ backgroundColor: '#D2461E' }} className="hover:opacity-90 text-white">
                                    Partager en sécurité
                                </Button>
                            </Link>
                            <Link href="/about">
                                <Button variant="outline" size="lg">
                                    En savoir plus
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="max-w-4xl mx-auto mb-8">
                        <SecurityTips />
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <Card>
                            <CardHeader>
                                <div className="p-2 bg-green-100 rounded-lg w-fit">
                                    <Lock className="w-6 h-6 text-green-600" />
                                </div>
                                <CardTitle>AES-256 dans votre navigateur</CardTitle>
                                <CardDescription>
                                    Vos données sont chiffrées en AES-256-GCM dans votre navigateur avant de quitter votre appareil
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card>
                            <CardHeader>
                                <div className="p-2 bg-orange-100 rounded-lg w-fit">
                                    <Clock className="w-6 h-6 text-orange-600" />
                                </div>
                                <CardTitle>Expiration automatique</CardTitle>
                                <CardDescription>
                                    Choisissez une durée d’expiration ou un nombre de lectures : la destruction est automatique dans Redis
                                </CardDescription>
                            </CardHeader>
                        </Card>

                        <Card>
                            <CardHeader>
                                <div className="p-2 bg-purple-100 rounded-lg w-fit">
                                    <Key className="w-6 h-6 text-purple-600" />
                                </div>
                                <CardTitle>Zéro connaissance</CardTitle>
                                <CardDescription>
                                    Les clés de chiffrement ne sont jamais envoyées à nos serveurs : elles sont intégrées au fragment de l’URL
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </div>

                    <div className="mt-16">
                        <Card className="max-w-2xl mx-auto">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Server className="w-6 h-6" />
                                    Comment ça marche
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-left space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                                        1
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Chiffrement dans votre navigateur</h4>
                                        <p className="text-gray-600">
                                            Une clé AES-256 est générée dans votre navigateur et vos données sont chiffrées localement
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                                        2
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Stockage sécurisé</h4>
                                        <p className="text-gray-600">
                                            Seules les données chiffrées sont stockées dans Redis, avec expiration automatique. Aucune clé n’est conservée
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                                        3
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Clé dans le fragment de l’URL</h4>
                                        <p className="text-gray-600">
                                            La clé de déchiffrement est intégrée au fragment de l’URL (#) et n’est jamais envoyée à nos serveurs
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                                        4
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">Déchiffrement dans le navigateur du destinataire</h4>
                                        <p className="text-gray-600">
                                            Le navigateur du destinataire déchiffre les données localement : le serveur ne voit jamais le contenu en clair
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="mt-16 text-center">
                        <div className="rounded-lg p-6 max-w-2xl mx-auto" style={{ backgroundColor: '#FDF2F2', borderColor: '#D2461E', borderWidth: '1px' }}>
                            <h3 className="text-lg font-semibold mb-2" style={{ color: '#8B1A00' }}>Architecture zéro connaissance</h3>
                            <p style={{ color: '#B91C1C' }}>
                                Nous n’avons jamais accès à vos clés de chiffrement ni à vos données en clair. Tout est chiffré et
                                déchiffré dans votre navigateur, avec la Web Crypto API.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}