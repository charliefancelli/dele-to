import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Flame, ArrowLeft, Shield, Lock, AlertTriangle } from "lucide-react"
import Link from "next/link"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'DELE.TO - Alternative à OneTimeSecret',
  description: 'DELE.TO offre une véritable sécurité zéro connaissance comme alternative à OneTimeSecret. Comparez le chiffrement dans le navigateur et le chiffrement côté serveur.',
  openGraph: {
    title: 'DELE.TO - Alternative à OneTimeSecret',
    description: 'Véritable alternative zéro connaissance à OneTimeSecret, avec chiffrement dans le navigateur et une protection de la vie privée supérieure.',
    images: ['/SEO.png'],
  },
}

const comparisonData = [
  {
    feature: "Chiffrement dans le navigateur",
    deleto: true,
    onetimesecret: false,
    details: "DELE.TO chiffre dans le navigateur, OneTimeSecret chiffre sur le serveur"
  },
  {
    feature: "Architecture zéro connaissance",
    deleto: true,
    onetimesecret: false,
    details: "DELE.TO ne voit jamais vos données, OneTimeSecret les traite côté serveur"
  },
  {
    feature: "Durées d’expiration personnalisées",
    deleto: true,
    onetimesecret: false,
    details: "Nécessite une inscription"
  },
  {
    feature: "Limite du nombre de lectures",
    deleto: true,
    onetimesecret: false,
    details: "Nécessite une inscription"
  },
  {
    feature: "Protection par mot de passe",
    deleto: true,
    onetimesecret: false,
    details: "Nécessite une inscription"
  },
  {
    feature: "Interface et expérience modernes",
    deleto: true,
    onetimesecret: false,
    details: "DELE.TO propose une interface plus moderne et plus soignée"
  },
  {
    feature: "Adapté au mobile",
    deleto: true,
    onetimesecret: "partiel",
    details: "DELE.TO est entièrement optimisé pour le mobile"
  },
  {
    feature: "Partage de fichiers",
    deleto: "coming-soon",
    onetimesecret: false,
    details: "Aucun des deux ne prend actuellement en charge l’envoi de fichiers"
  },
  {
    feature: "Accès API",
    deleto: false,
    onetimesecret: true,
    details: "OneTimeSecret propose une API REST"
  },
  {
    feature: "Option auto-hébergée",
    deleto: true,
    onetimesecret: true,
    details: "OneTimeSecret disponible dès maintenant, DELE.TO à venir"
  },
  {
    feature: "Open source",
    deleto: true,
    onetimesecret: true,
    details: "Les deux sont des projets open source"
  },
  {
    feature: "Partage à plusieurs destinataires",
    deleto: true,
    onetimesecret: false,
    details: "DELE.TO permet le partage à plusieurs destinataires"
  }
]

export default function OneTimeSecretComparison() {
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
              DELE.TO - Alternative à OneTimeSecret
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comparaison entre chiffrement dans le navigateur et chiffrement côté serveur. Les deux outils sont populaires,
              mais ils traitent vos données très différemment.
            </p>
          </div>

          {/* Security Alert */}
          <Card className="mb-8 border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-900">
                <AlertTriangle className="w-5 h-5" />
                Différence de sécurité critique
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-amber-800">
                <strong>DELE.TO</strong> chiffre vos données dans votre navigateur avant tout envoi (zéro connaissance).
                <strong> OneTimeSecret</strong> reçoit vos données en clair et les chiffre sur ses serveurs.
                C’est une différence d’architecture fondamentale, qui a un impact sur votre confidentialité et votre sécurité.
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
                    <CardDescription>Zéro connaissance, chiffrement dans le navigateur</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge style={{ backgroundColor: '#D2461E' }} className="text-white">Zéro connaissance</Badge>
                    <Badge variant="outline">Dans le navigateur</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Vos données sont chiffrées dans votre navigateur en AES-256-GCM avant même de quitter votre appareil.
                    Le serveur ne voit jamais vos données en clair ni vos clés de chiffrement.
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
                    <Lock className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>OneTimeSecret</CardTitle>
                    <CardDescription>Solution bien établie et riche en fonctionnalités</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-600">Entreprise</Badge>
                    <Badge variant="outline">Accès API</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Une solution mature dotée de fonctionnalités entreprise, dont l’accès API, les domaines personnalisés 
                    et l’aide à la conformité. Chiffre les données sur le serveur après les avoir reçues.
                  </p>
                  <div className="pt-2">
                    <Button variant="outline" asChild>
                      <a href="https://onetimesecret.com" target="_blank" rel="noopener noreferrer">
                        Visiter OneTimeSecret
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
                      <th className="text-center py-3 px-4 font-medium">OneTimeSecret</th>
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
                          {item.onetimesecret === true ? (
                            <Check className="w-5 h-5 text-green-600 mx-auto" />
                          ) : item.onetimesecret === false ? (
                            <X className="w-5 h-5 text-red-500 mx-auto" />
                          ) : (
                            <span className="text-sm text-yellow-600">{item.onetimesecret}</span>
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
                Comprendre les différences de sécurité fondamentales
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg" style={{ color: '#D2461E' }}>DELE.TO : zéro connaissance</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold" style={{ backgroundColor: '#D2461E' }}>1</div>
                      <div>
                        <p className="font-medium">Le navigateur génère une clé AES-256</p>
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
                  <h4 className="font-semibold text-lg text-blue-600">OneTimeSecret : côté serveur</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 rounded-full text-white text-xs flex items-center justify-center font-bold">1</div>
                      <div>
                        <p className="font-medium">Données envoyées au serveur</p>
                        <p className="text-sm text-gray-600">Données en clair transmises via HTTPS</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 rounded-full text-white text-xs flex items-center justify-center font-bold">2</div>
                      <div>
                        <p className="font-medium">Le serveur chiffre avec une phrase secrète</p>
                        <p className="text-sm text-gray-600">Le chiffrement a lieu sur les serveurs de OneTimeSecret</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 rounded-full text-white text-xs flex items-center justify-center font-bold">3</div>
                      <div>
                        <p className="font-medium">Hash bcrypt stocké</p>
                        <p className="text-sm text-gray-600">Le serveur a temporairement accès au texte en clair</p>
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
                    <span>avez besoin d’une confidentialité maximale (zéro connaissance)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>voulez un chiffrement dans le navigateur</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>préférez une interface moderne et adaptée au mobile</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>partagez surtout des secrets au format texte</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>appréciez les conseils de sécurité intégrés</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-blue-600">Choisissez OneTimeSecret si vous :</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>avez besoin d’un accès API pour l’automatisation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>voulez des domaines et une image de marque personnalisés</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>faites confiance au chiffrement côté serveur</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>avez besoin de fonctions de conformité (SOC2, RGPD)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>disposez déjà d’intégrations d’entreprise</span>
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
                  Le choix entre DELE.TO et OneTimeSecret dépend de vos exigences de sécurité et de vos besoins en fonctionnalités :
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg" style={{ backgroundColor: '#FDF2F2', borderColor: '#D2461E', borderWidth: '1px' }}>
                    <h4 className="font-semibold mb-2" style={{ color: '#8B1A00' }}>Pour une sécurité maximale</h4>
                    <p className="text-sm" style={{ color: '#B91C1C' }}>
                      Choisissez DELE.TO si la confidentialité est votre priorité absolue. Avec l’architecture zéro connaissance, vos données ne sont jamais exposées au serveur.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold mb-2 text-blue-900">Pour les fonctionnalités entreprise</h4>
                    <p className="text-sm text-blue-800">
                      Choisissez OneTimeSecret si vous avez besoin d’un accès API ou de domaines personnalisés, ou si le chiffrement côté serveur ne vous dérange pas.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <Link href="/create">
              <Button size="lg" style={{ backgroundColor: '#D2461E' }} className="text-white hover:opacity-90">
                Découvrir la sécurité zéro connaissance
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
