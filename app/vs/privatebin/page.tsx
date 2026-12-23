import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Flame, ArrowLeft, Shield, Lock, Code } from "lucide-react"
import Link from "next/link"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'DELE.TO - Alternative à PrivateBin',
  description: 'DELE.TO offre une sécurité zéro connaissance moderne comme alternative à PrivateBin. Comparez le chiffrement dans le navigateur, la protection par mot de passe et l’expérience utilisateur.',
  openGraph: {
    title: 'DELE.TO - Alternative à PrivateBin',
    description: 'Alternative moderne à PrivateBin, avec chiffrement zéro connaissance, protection par mot de passe et une expérience utilisateur supérieure.',
    images: ['/SEO.png'],
  },
}

const comparisonData = [
  {
    feature: "Chiffrement dans le navigateur",
    deleto: true,
    privatebin: true,
    details: "Les deux utilisent le chiffrement AES-256 dans le navigateur"
  },
  {
    feature: "Architecture zéro connaissance",
    deleto: true,
    privatebin: true,
    details: "Aucun des deux services ne peut accéder à vos données"
  },
  {
    feature: "Durées d’expiration personnalisées",
    deleto: true,
    privatebin: true,
    details: "Les deux proposent des réglages d’expiration souples"
  },
  {
    feature: "Limite du nombre de lectures",
    deleto: true,
    privatebin: true,
    details: "Fonction « détruit après lecture » dans les deux"
  },
  {
    feature: "Protection par mot de passe",
    deleto: true,
    privatebin: true,
    details: "Les deux proposent une protection par mot de passe en option"
  },
  {
    feature: "Interface et expérience modernes",
    deleto: true,
    privatebin: false,
    details: "DELE.TO propose une interface plus moderne et plus soignée"
  },
  {
    feature: "Adapté au mobile",
    deleto: true,
    privatebin: "partiel",
    details: "DELE.TO est entièrement optimisé pour le mobile"
  },
  {
    feature: "Partage de fichiers",
    deleto: "coming-soon",
    privatebin: true,
    details: "PrivateBin prend en charge l’envoi de fichiers, DELE.TO à venir"
  },
  {
    feature: "Coloration syntaxique",
    deleto: false,
    privatebin: true,
    details: "PrivateBin propose la coloration syntaxique du code"
  },
  {
    feature: "Option auto-hébergée",
    deleto: true,
    privatebin: true,
    details: "PrivateBin disponible dès maintenant, DELE.TO à venir"
  },
  {
    feature: "Open source",
    deleto: true,
    privatebin: true,
    details: "Les deux sont des projets open source"
  },
  {
    feature: "Partage à plusieurs destinataires",
    deleto: true,
    privatebin: false,
    details: "DELE.TO permet le partage à plusieurs destinataires"
  },
  {
    feature: "Fonction de discussion",
    deleto: false,
    privatebin: true,
    details: "PrivateBin permet de commenter les pastes"
  }
]

export default function PrivateBinComparison() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à l’accueil
            </Button>
          </Link>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              DELE.TO - Alternative à PrivateBin
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comparaison de deux solutions de partage sécurisé à zéro connaissance. Les deux proposent le chiffrement dans le navigateur, 
              mais elles répondent à des usages et à des publics différents.
            </p>
          </div>

          {/* Security Alert */}
          <Card className="mb-8 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-900">
                <Shield className="w-5 h-5" />
                Les deux offrent une sécurité zéro connaissance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-800">
                <strong>DELE.TO</strong> et <strong>PrivateBin</strong> utilisent tous deux le chiffrement dans le navigateur avec une architecture zéro connaissance.
                Vos données sont chiffrées dans votre navigateur avant d’être envoyées au serveur, ce qui garantit une confidentialité maximale.
                Le choix dépend des fonctionnalités, de l’expérience utilisateur et de l’usage prévu.
              </p>
            </CardContent>
          </Card>

          {/* Quick Overview */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-full" style={{ backgroundColor: '#D2461E' }}>
                    <Flame className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle>DELE.TO</CardTitle>
                    <CardDescription>Partage de secrets moderne, centré sur l’utilisateur</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge style={{ backgroundColor: '#D2461E' }} className="text-white">Interface moderne</Badge>
                    <Badge variant="outline">Protection par mot de passe</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Développé avec Next.js 14, avec une interface soignée, une protection par mot de passe en option 
                    et une conception pensée pour le mobile. Idéal pour partager des identifiants et du texte sensible.
                  </p>
                  <div className="pt-2">
                    <Link href="/create">
                      <Button style={{ backgroundColor: '#D2461E' }} className="text-white hover:opacity-90">
                        Essayer DELE.TO
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-gray-100 rounded-full">
                    <Code className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <CardTitle>PrivateBin</CardTitle>
                    <CardDescription>Pastebin pour développeurs</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-gray-600">Partage de code</Badge>
                    <Badge variant="outline">Auto-hébergé</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Un pastebin minimaliste et open source, avec coloration syntaxique, partage de fichiers 
                    et fonctions de discussion. Très adapté aux développeurs et au partage de code.
                  </p>
                  <div className="pt-2">
                    <Button variant="outline" asChild>
                      <a href="https://privatebin.info" target="_blank" rel="noopener noreferrer">
                        Visiter PrivateBin
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Comparison Table */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Comparaison des fonctionnalités</CardTitle>
              <CardDescription>
                Comparaison côte à côte des fonctionnalités et capacités clés
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium">Fonctionnalité</th>
                      <th className="text-center py-3 px-4 font-medium">DELE.TO</th>
                      <th className="text-center py-3 px-4 font-medium">PrivateBin</th>
                      <th className="text-left py-3 px-4 font-medium">Détails</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((item, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-3 px-4 font-medium">{item.feature}</td>
                        <td className="py-3 px-4 text-center">
                          {item.deleto === true ? (
                            <Check className="w-5 h-5 text-green-600 mx-auto" />
                          ) : item.deleto === false ? (
                            <X className="w-5 h-5 text-red-500 mx-auto" />
                          ) : item.deleto === "coming-soon" ? (
                            <span className="text-sm text-amber-600 font-medium">Bientôt</span>
                          ) : (
                            <span className="text-sm text-yellow-600">{item.deleto}</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {item.privatebin === true ? (
                            <Check className="w-5 h-5 text-green-600 mx-auto" />
                          ) : item.privatebin === false ? (
                            <X className="w-5 h-5 text-red-500 mx-auto" />
                          ) : (
                            <span className="text-sm text-yellow-600">{item.privatebin}</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">{item.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Security Deep Dive */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Comparaison des architectures de sécurité</CardTitle>
              <CardDescription>
                Les deux plateformes offrent une excellente sécurité zéro connaissance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg" style={{ color: '#D2461E' }}>DELE.TO : zéro connaissance moderne</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold" style={{ backgroundColor: '#D2461E' }}>1</div>
                      <div>
                        <p className="font-medium">Le navigateur génère une clé AES-256-GCM</p>
                        <p className="text-sm text-gray-600">Génération de clé cryptographiquement sûre</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold" style={{ backgroundColor: '#D2461E' }}>2</div>
                      <div>
                        <p className="font-medium">Données chiffrées dans le navigateur</p>
                        <p className="text-sm text-gray-600">Vos données ne quittent jamais votre appareil sans être chiffrées</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold" style={{ backgroundColor: '#D2461E' }}>3</div>
                      <div>
                        <p className="font-medium">La clé reste dans le fragment d’URL</p>
                        <p className="text-sm text-gray-600">Le serveur ne reçoit jamais la clé de chiffrement</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-lg text-gray-600">PrivateBin : zéro connaissance éprouvée</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gray-600 rounded-full text-white text-xs flex items-center justify-center font-bold">1</div>
                      <div>
                        <p className="font-medium">Chiffrement AES-256 dans le navigateur</p>
                        <p className="text-sm text-gray-600">Chiffrement éprouvé dans le navigateur</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gray-600 rounded-full text-white text-xs flex items-center justify-center font-bold">2</div>
                      <div>
                        <p className="font-medium">Architecture zéro connaissance</p>
                        <p className="text-sm text-gray-600">Le serveur ne peut pas accéder aux données en clair</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gray-600 rounded-full text-white text-xs flex items-center justify-center font-bold">3</div>
                      <div>
                        <p className="font-medium">Transparence de l’open source</p>
                        <p className="text-sm text-gray-600">Code auditable et auto-hébergeable</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Use Cases */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle style={{ color: '#D2461E' }}>Choisissez DELE.TO si vous :</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>voulez une interface moderne et soignée</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>partagez surtout des mots de passe et des identifiants</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>appréciez une conception et une expérience pensées pour le mobile</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>avez besoin de conseils de sécurité intégrés</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>préférez les solutions hébergées à l’auto-hébergement</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-gray-600">Choisissez PrivateBin si vous :</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>partagez des extraits de code avec coloration syntaxique</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>avez besoin du partage de fichiers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>voulez des fonctions de discussion et de commentaire</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>préférez les solutions auto-hébergées</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>appréciez la transparence de l’open source</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Final Recommendation */}
          <Card>
            <CardHeader>
              <CardTitle>Notre recommandation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600">
                  DELE.TO et PrivateBin sont deux excellentes solutions zéro connaissance. Votre choix dépend de votre usage principal :
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg" style={{ backgroundColor: '#FDF2F2', borderColor: '#D2461E', borderWidth: '1px' }}>
                    <h4 className="font-semibold mb-2" style={{ color: '#8B1A00' }}>Pour le partage de mots de passe</h4>
                    <p className="text-sm" style={{ color: '#B91C1C' }}>
                      Choisissez DELE.TO pour son interface moderne, son optimisation mobile et sa spécialisation dans le partage sécurisé d’identifiants.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold mb-2 text-gray-900">Pour le partage de code et de fichiers</h4>
                    <p className="text-sm text-gray-800">
                      Choisissez PrivateBin si vous avez besoin de la coloration syntaxique, du partage de fichiers.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <Link href="/create">
              <Button size="lg" style={{ backgroundColor: '#D2461E' }} className="text-white hover:opacity-90">
                Essayer DELE.TO pour un partage sécurisé
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
