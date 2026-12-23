import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Flame, ArrowLeft, Shield, Lock, Zap, Code, AlertTriangle } from "lucide-react"
import Link from "next/link"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'DELE.TO - Alternative à Yopass, PasswordPusher, PrivateBin et OneTimeSecret',
  description: 'DELE.TO est l’alternative moderne aux outils de partage sécurisé les plus connus. Chiffrement zéro connaissance, protection par mot de passe et expérience utilisateur supérieure.',
  openGraph: {
    title: 'DELE.TO - Alternative aux outils de partage de mots de passe les plus connus',
    description: 'Alternative moderne à Yopass, PasswordPusher, PrivateBin, OneTimeSecret et aux autres outils de partage sécurisé, avec une sécurité zéro connaissance.',
    images: ['/SEO.png'],
  },
}

const alternatives = [
  {
    name: "DELE.TO",
    description: "Partage de mots de passe moderne, à zéro connaissance, avec chiffrement dans le navigateur",
    icon: Flame,
    color: "#D2461E",
    features: ["Zéro connaissance", "Chiffrement dans le navigateur", "Partage à plusieurs destinataires", "Protection par mot de passe", "Interface moderne", "Pensé pour le mobile"],
    pricing: "Gratuit",
    security: "Excellente",
    usability: "Excellente",
    openSource: true,
    selfHosted: true,
    pros: ["Véritable architecture zéro connaissance", "Partage à plusieurs destinataires", "Interface moderne et intuitive", "Protection par mot de passe en option", "Optimisé pour le mobile"],
    cons: ["Partage de fichiers à venir"],
    bestFor: "les équipes qui privilégient la confidentialité et l’expérience utilisateur"
  },
  {
    name: "Yopass",
    description: "Partage sécurisé bien établi, avec prise en charge des fichiers",
    icon: Shield,
    color: "#2563eb",
    features: ["Chiffrement dans le navigateur", "Partage de fichiers", "Open source", "Auto-hébergé", "Bien établi"],
    pricing: "Gratuit",
    security: "Excellente",
    usability: "Bonne",
    openSource: true,
    selfHosted: true,
    pros: ["Prise en charge du partage de fichiers", "Fiabilité éprouvée", "Développement actif", "Plusieurs options de déploiement"],
    cons: ["Interface basique", "Pas de protection par mot de passe", "Optimisation mobile limitée"],
    bestFor: "les utilisateurs qui doivent partager des fichiers avec des mots de passe"
  },
  {
    name: "PasswordPusher",
    description: "Partage riche en fonctionnalités, avec accès API",
    icon: Lock,
    color: "#7c3aed",
    features: ["Chiffrement côté serveur", "Partage de fichiers", "Accès API", "Partage d’URL", "Fonctionnalités étendues"],
    pricing: "Gratuit / Payant",
    security: "Bonne",
    usability: "Bonne",
    openSource: true,
    selfHosted: true,
    pros: ["Large éventail de fonctionnalités", "Accès API", "Partage de fichiers et d’URL", "Bonne documentation"],
    cons: ["Chiffrement côté serveur", "Pas de zéro connaissance", "Interface complexe"],
    bestFor: "les organisations qui ont besoin d’une intégration API et du partage de fichiers"
  },
  {
    name: "PrivateBin",
    description: "Pastebin pour développeurs, avec chiffrement zéro connaissance",
    icon: Code,
    color: "#6b7280",
    features: ["Zéro connaissance", "Partage de code", "Coloration syntaxique", "Partage de fichiers", "Discussion"],
    pricing: "Gratuit",
    security: "Excellente",
    usability: "Bonne",
    openSource: true,
    selfHosted: true,
    pros: ["Architecture zéro connaissance", "Coloration syntaxique", "Partage de fichiers", "Fonctions de discussion"],
    cons: ["Interface basique", "Destiné aux développeurs", "Optimisation mobile limitée"],
    bestFor: "les développeurs qui partagent des extraits de code et des fichiers"
  },
  {
    name: "OneTimeSecret",
    description: "Orienté entreprise, avec API et fonctions de conformité",
    icon: AlertTriangle,
    color: "#3b82f6",
    features: ["Chiffrement côté serveur", "Accès API", "Domaines personnalisés", "Conformité", "Entreprise"],
    pricing: "Gratuit / Payant",
    security: "Bonne",
    usability: "Bonne",
    openSource: true,
    selfHosted: true,
    pros: ["Accès API", "Domaines personnalisés", "Fonctions de conformité", "Support entreprise"],
    cons: ["Chiffrement côté serveur", "Pas de zéro connaissance", "Fonctionnalités payantes"],
    bestFor: "les entreprises qui ont besoin d’une intégration API et de conformité"
  }
]

const comparisonMatrix = [
  { feature: "Partage à plusieurs destinataires", deleto: true, yopass: false, passwordpusher: false, privatebin: false, onetimesecret: false },
  { feature: "Zéro connaissance", deleto: true, yopass: true, passwordpusher: false, privatebin: true, onetimesecret: false },
  { feature: "Chiffrement dans le navigateur", deleto: true, yopass: true, passwordpusher: false, privatebin: true, onetimesecret: false },
  { feature: "Protection par mot de passe", deleto: true, yopass: false, passwordpusher: false, privatebin: true, onetimesecret: true },
  { feature: "Partage de fichiers", deleto: "coming-soon", yopass: true, passwordpusher: true, privatebin: true, onetimesecret: false },
  { feature: "Accès API", deleto: false, yopass: false, passwordpusher: true, privatebin: false, onetimesecret: true },
  { feature: "Auto-hébergé", deleto: true, yopass: true, passwordpusher: true, privatebin: true, onetimesecret: true },
  { feature: "Open source", deleto: true, yopass: true, passwordpusher: true, privatebin: true, onetimesecret: true },
  { feature: "Optimisé pour le mobile", deleto: true, yopass: false, passwordpusher: false, privatebin: false, onetimesecret: false },
  { feature: "Coloration syntaxique", deleto: false, yopass: false, passwordpusher: false, privatebin: true, onetimesecret: false },
]

export default function AlternativesPage() {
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

        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              DELE.TO - Alternative aux outils de partage de mots de passe les plus connus
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comparez les 5 meilleurs outils de partage sécurisé de mots de passe. Trouvez la solution idéale
              pour vos besoins de sécurité, la taille de votre équipe et vos contraintes techniques.
            </p>
          </div>

          {/* Top 3 Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {alternatives.slice(0, 3).map((alt, index) => {
              const IconComponent = alt.icon
              return (
                <Card key={index} className="relative h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-full flex-shrink-0" style={{ backgroundColor: alt.color }}>
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-lg">{alt.name}</CardTitle>
                          {alt.name === "DELE.TO" && (
                            <Badge style={{ backgroundColor: '#D2461E' }} className="text-white text-xs">
                              Recommandé
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-sm">{alt.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {alt.features.slice(0, 3).map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium">Sécurité :</span>
                          <span className={`text-xs font-medium ${
                            alt.security === 'Excellente' ? 'text-green-600' :
                            alt.security === 'Bonne' ? 'text-blue-600' : 'text-yellow-600'
                          }`}>
                            {alt.security}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium">Ergonomie :</span>
                          <span className={`text-xs font-medium ${
                            alt.usability === 'Excellente' ? 'text-green-600' : 'text-blue-600'
                          }`}>
                            {alt.usability}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium">Prix :</span>
                          <span className="text-xs text-gray-600 dark:text-gray-400">{alt.pricing}</span>
                        </div>
                      </div>

                      <div className="text-xs text-gray-600 dark:text-gray-400 border-t pt-2">
                        <strong>Idéal pour :</strong> {alt.bestFor}
                      </div>

                      {alt.name === "DELE.TO" && (
                        <Link href="/create">
                          <Button size="sm" style={{ backgroundColor: '#D2461E' }} className="w-full text-white hover:opacity-90">
                            Essayer maintenant
                          </Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Additional Alternatives */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              Autres alternatives
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {alternatives.slice(3).map((alt, index) => {
                const IconComponent = alt.icon
                return (
                  <Card key={index + 3} className="relative h-full">
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-full flex-shrink-0" style={{ backgroundColor: alt.color }}>
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-lg">{alt.name}</CardTitle>
                          </div>
                          <CardDescription className="text-sm">{alt.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-1">
                          {alt.features.slice(0, 3).map((feature, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-medium">Sécurité :</span>
                            <span className={`text-xs font-medium ${
                              alt.security === 'Excellente' ? 'text-green-600' :
                              alt.security === 'Bonne' ? 'text-blue-600' : 'text-yellow-600'
                            }`}>
                              {alt.security}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-medium">Ergonomie :</span>
                            <span className={`text-xs font-medium ${
                              alt.usability === 'Excellente' ? 'text-green-600' : 'text-blue-600'
                            }`}>
                              {alt.usability}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-medium">Prix :</span>
                            <span className="text-xs text-gray-600 dark:text-gray-400">{alt.pricing}</span>
                          </div>
                        </div>

                        <div className="text-xs text-gray-600 dark:text-gray-400 border-t pt-2">
                          <strong>Idéal pour :</strong> {alt.bestFor}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Detailed Comparison Matrix */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Tableau comparatif des fonctionnalités</CardTitle>
              <CardDescription>
                Comparez les fonctionnalités clés des principales plateformes de partage sécurisé
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2 font-medium">Fonctionnalité</th>
                      <th className="text-center py-3 px-2 font-medium">DELE.TO</th>
                      <th className="text-center py-3 px-2 font-medium">Yopass</th>
                      <th className="text-center py-3 px-2 font-medium">PasswordPusher</th>
                      <th className="text-center py-3 px-2 font-medium">PrivateBin</th>
                      <th className="text-center py-3 px-2 font-medium">OneTimeSecret</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonMatrix.map((row, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                        <td className="py-2 px-2 font-medium">{row.feature}</td>
                        <td className="py-2 px-2 text-center">
                          {row.deleto === true ? (
                            <Check className="w-4 h-4 text-green-600 mx-auto" />
                          ) : row.deleto === false ? (
                            <X className="w-4 h-4 text-red-500 mx-auto" />
                          ) : row.deleto === "coming-soon" ? (
                            <span className="text-xs text-amber-600 font-medium">Bientôt</span>
                          ) : (
                            <X className="w-4 h-4 text-red-500 mx-auto" />
                          )}
                        </td>
                        <td className="py-2 px-2 text-center">
                          {row.yopass ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <X className="w-4 h-4 text-red-500 mx-auto" />}
                        </td>
                        <td className="py-2 px-2 text-center">
                          {row.passwordpusher ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <X className="w-4 h-4 text-red-500 mx-auto" />}
                        </td>
                        <td className="py-2 px-2 text-center">
                          {row.privatebin === true ? (
                            <Check className="w-4 h-4 text-green-600 mx-auto" />
                          ) : row.privatebin === false ? (
                            <X className="w-4 h-4 text-red-500 mx-auto" />
                          ) : row.privatebin === "coming-soon" ? (
                            <span className="text-xs text-amber-600 font-medium">Bientôt</span>
                          ) : (
                            <X className="w-4 h-4 text-red-500 mx-auto" />
                          )}
                        </td>
                        <td className="py-2 px-2 text-center">
                          {row.onetimesecret === true ? (
                            <Check className="w-4 h-4 text-green-600 mx-auto" />
                          ) : row.onetimesecret === false ? (
                            <X className="w-4 h-4 text-red-500 mx-auto" />
                          ) : row.onetimesecret === "coming-soon" ? (
                            <span className="text-xs text-amber-600 font-medium">Bientôt</span>
                          ) : (
                            <X className="w-4 h-4 text-red-500 mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Use Case Recommendations */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600">🏢 Pour les entreprises</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">Meilleur choix : DELE.TO</p>
                    <p className="text-sm text-gray-600">Sécurité zéro connaissance et interface professionnelle</p>
                  </div>
                  <div>
                    <p className="font-medium">Alternative : OneTimeSecret</p>
                    <p className="text-sm text-gray-600">Si vous avez besoin d’un accès API et de fonctionnalités entreprise</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-blue-600">👨‍💻 Pour les développeurs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">Meilleur choix : PrivateBin</p>
                    <p className="text-sm text-gray-600">Zéro connaissance, avec des fonctions de partage de code</p>
                  </div>
                  <div>
                    <p className="font-medium">Alternative : DELE.TO</p>
                    <p className="text-sm text-gray-600">Pour une sécurité maximale et une interface moderne</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-purple-600">👤 Pour un usage personnel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">Meilleur choix : DELE.TO</p>
                    <p className="text-sm text-gray-600">
                      Équilibre parfait entre sécurité et ergonomie
                    </p>
                  </div>
                  <div>
                    <p className="font-medium">Alternative : PrivateBin</p>
                    <p className="text-sm text-gray-600">Pour un partage zéro connaissance avec prise en charge des fichiers</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Security Comparison */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Comparaison des modèles de sécurité</CardTitle>
              <CardDescription>
                Comprendre comment chaque plateforme traite vos données sensibles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-4 text-green-600">Zéro connaissance (le plus sûr)</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-1 rounded-full" style={{ backgroundColor: '#D2461E' }}>
                        <Flame className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">DELE.TO</p>
                        <p className="text-sm text-gray-600">Chiffrement AES-256-GCM dans le navigateur</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-1 bg-blue-600 rounded-full">
                        <Shield className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">Yopass</p>
                        <p className="text-sm text-gray-600">Chiffrement AES dans le navigateur</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-1 bg-gray-600 rounded-full">
                        <Code className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">PrivateBin</p>
                        <p className="text-sm text-gray-600">Pastebin à chiffrement zéro connaissance</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-4 text-yellow-600">Chiffrement côté serveur</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-1 bg-purple-600 rounded-full">
                        <Lock className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">PasswordPusher</p>
                        <p className="text-sm text-gray-600">Le serveur reçoit le texte en clair, puis le chiffre</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="p-1 bg-blue-600 rounded-full">
                        <AlertTriangle className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">OneTimeSecret</p>
                        <p className="text-sm text-gray-600">Chiffrement côté serveur avec phrase secrète</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Final Recommendation */}
          <Card>
            <CardHeader>
              <CardTitle>Pourquoi choisir DELE.TO ?</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="p-3 rounded-full mx-auto mb-3 w-fit" style={{ backgroundColor: '#D2461E' }}>
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">Sécurité maximale</h4>
                  <p className="text-sm text-gray-600">
                    Véritable architecture zéro connaissance, avec chiffrement AES-256-GCM dans le navigateur
                  </p>
                </div>
                <div className="text-center">
                  <div className="p-3 rounded-full mx-auto mb-3 w-fit" style={{ backgroundColor: '#D2461E' }}>
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">Expérience moderne</h4>
                  <p className="text-sm text-gray-600">
                    Développé avec Next.js 14, avec une interface soignée et pensée pour le mobile
                  </p>
                </div>
                <div className="text-center">
                  <div className="p-3 rounded-full mx-auto mb-3 w-fit" style={{ backgroundColor: '#D2461E' }}>
                    <Lock className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold mb-2">Protection supplémentaire</h4>
                  <p className="text-sm text-gray-600">
                    Protection par mot de passe en option et conseils de sécurité intégrés
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <Link href="/create">
              <Button size="lg" style={{ backgroundColor: '#D2461E' }} className="text-white hover:opacity-90">
                Essayer DELE.TO - Le choix de la sécurité
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}