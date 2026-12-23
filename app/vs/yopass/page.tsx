import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Flame, ArrowLeft } from "lucide-react"
import Link from "next/link"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'DELE.TO - Alternative à Yopass pour le partage sécurisé de mots de passe',
  description: 'DELE.TO est une alternative moderne à Yopass, avec chiffrement zéro connaissance, protection par mot de passe et conception pensée pour le mobile. Comparez les fonctionnalités et la sécurité.',
  openGraph: {
    title: 'DELE.TO - Alternative à Yopass pour le partage sécurisé de mots de passe',
    description: 'Alternative moderne à Yopass, avec chiffrement zéro connaissance, protection par mot de passe et une expérience utilisateur supérieure.',
    images: ['/SEO.png'],
  },
}

const comparisonData = [
  {
    feature: "Chiffrement dans le navigateur",
    deleto: true,
    yopass: true,
    details: "Les deux utilisent le chiffrement AES-256 dans le navigateur"
  },
  {
    feature: "Architecture zéro connaissance",
    deleto: true,
    yopass: true,
    details: "Aucun des deux services ne peut accéder à vos données"
  },
  {
    feature: "Durées d’expiration personnalisées",
    deleto: true,
    yopass: true,
    details: "Les deux proposent des réglages d’expiration souples"
  },
  {
    feature: "Limite du nombre de lectures",
    deleto: true,
    yopass: true,
    details: "Fonction « détruit après lecture »"
  },
  {
    feature: "Protection par mot de passe",
    deleto: true,
    yopass: false,
    details: "DELE.TO ajoute une couche de mot de passe en option"
  },
  {
    feature: "Interface et expérience modernes",
    deleto: true,
    yopass: false,
    details: "DELE.TO propose une interface plus soignée"
  },
  {
    feature: "Adapté au mobile",
    deleto: true,
    yopass: "partiel",
    details: "DELE.TO est entièrement optimisé pour le mobile"
  },
  {
    feature: "Partage de fichiers",
    deleto: "coming-soon",
    yopass: true,
    details: "Yopass prend en charge l’envoi de fichiers, DELE.TO à venir"
  },
  {
    feature: "Option auto-hébergée",
    deleto: true,
    yopass: true,
    details: "Yopass disponible dès maintenant, DELE.TO à venir"
  },
  {
    feature: "Open source",
    deleto: true,
    yopass: true,
    details: "Les deux sont des projets open source"
  },
  {
    feature: "Partage à plusieurs destinataires",
    deleto: true,
    yopass: false,
    details: "DELE.TO permet le partage à plusieurs destinataires"
  }
]

export default function YopassComparison() {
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
              DELE.TO - Alternative à Yopass
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comparaison de deux solutions populaires de partage sécurisé de mots de passe. Les deux proposent le chiffrement dans le navigateur, 
              mais laquelle répond à vos besoins ?
            </p>
          </div>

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
                    <CardDescription>Conception moderne, centrée sur l’utilisateur</CardDescription>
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
                    et une conception pensée pour le mobile. Idéal pour les équipes et les particuliers attachés à l’expérience utilisateur.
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
                  <div className="p-2 bg-blue-100 rounded-full">
                    <div className="w-6 h-6 bg-blue-600 rounded"></div>
                  </div>
                  <div>
                    <CardTitle>Yopass</CardTitle>
                    <CardDescription>Bien établi, riche en fonctionnalités</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-600">Partage de fichiers</Badge>
                    <Badge variant="outline">Bien établi</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Une solution mature, avec partage de fichiers et qui a fait ses preuves. 
                    Très adaptée aux utilisateurs qui doivent partager des fichiers en plus des mots de passe.
                  </p>
                  <div className="pt-2">
                    <Button variant="outline" asChild>
                      <a href="https://yopass.se" target="_blank" rel="noopener noreferrer">
                        Visiter Yopass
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
                      <th className="text-center py-3 px-4 font-medium">Yopass</th>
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
                          {item.yopass === true ? (
                            <Check className="w-5 h-5 text-green-600 mx-auto" />
                          ) : item.yopass === false ? (
                            <X className="w-5 h-5 text-red-500 mx-auto" />
                          ) : (
                            <span className="text-sm text-yellow-600">{item.yopass}</span>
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
                    <span>avez besoin d’une protection par mot de passe en option</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>partagez des identifiants au format texte (partage de fichiers à venir)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>appréciez une conception pensée pour le mobile</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>voulez des astuces et des conseils de sécurité intégrés</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-blue-600">Choisissez Yopass si vous :</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>devez partager des fichiers en plus des mots de passe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>préférez les solutions bien établies et éprouvées</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>n’avez pas besoin d’une protection par mot de passe supplémentaire</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>voulez une approche minimaliste</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>avez déjà des habitudes de travail avec Yopass</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Security Comparison */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Analyse de sécurité</CardTitle>
              <CardDescription>
                Les deux solutions offrent une sécurité solide, mais avec des approches différentes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3" style={{ color: '#D2461E' }}>Sécurité de DELE.TO</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Chiffrement AES-256-GCM dans le navigateur</li>
                    <li>• Clés dans le fragment d’URL (jamais envoyées au serveur)</li>
                    <li>• Couche de protection par mot de passe en option</li>
                    <li>• Astuces de sécurité et bonnes pratiques intégrées</li>
                    <li>• TTL Redis pour le nettoyage automatique</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-blue-600">Sécurité de Yopass</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Chiffrement AES-256 dans le navigateur</li>
                    <li>• Architecture zéro connaissance</li>
                    <li>• Fiabilité éprouvée et audits</li>
                    <li>• Chiffrement des fichiers</li>
                    <li>• Plusieurs options de stockage backend</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Final Recommendation */}
          <Card>
            <CardHeader>
              <CardTitle>Notre recommandation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600">
                  DELE.TO et Yopass sont deux excellents choix pour le partage sécurisé de mots de passe. Votre choix dépend de vos besoins précis :
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg" style={{ backgroundColor: '#FDF2F2', borderColor: '#D2461E', borderWidth: '1px' }}>
                    <h4 className="font-semibold mb-2" style={{ color: '#8B1A00' }}>Pour les équipes modernes</h4>
                    <p className="text-sm" style={{ color: '#B91C1C' }}>
                      Choisissez DELE.TO pour son interface soignée, son optimisation mobile et ses fonctions de sécurité supplémentaires, comme la protection par mot de passe.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold mb-2 text-blue-900">Pour le partage de fichiers</h4>
                    <p className="text-sm text-blue-800">
                      Choisissez Yopass si vous devez partager des fichiers en plus des mots de passe ou si vous préférez une solution mieux établie.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <Link href="/create">
              <Button size="lg" style={{ backgroundColor: '#D2461E' }} className="text-white hover:opacity-90">
                Essayer DELE.TO maintenant
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}