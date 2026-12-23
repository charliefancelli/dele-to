import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lock, Eye, Server, Key, ArrowLeft, Shield } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retourner à l’accueil
            </Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Une architecture de sécurité zéro connaissance</h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Comprendre la sécurité et le chiffrement avancés de DELE.TO
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <Lock className="w-8 h-8 mb-2 text-orange-600 dark:text-orange-400" />
                <CardTitle>AES-256-GCM dans votre navigateur</CardTitle>
                <CardDescription>Un chiffrement de niveau militaire, réalisé entièrement dans votre navigateur</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Nous utilisons la Web Crypto API pour générer des clés de chiffrement AES-256-GCM et chiffrer vos
                  données localement. La clé de chiffrement ne quitte jamais votre appareil : elle est intégrée au
                  fragment de l’URL.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Key className="w-8 h-8 mb-2 text-orange-600 dark:text-orange-400" />
                <CardTitle>Clé stockée dans le fragment de l’URL</CardTitle>
                <CardDescription>Les clés de chiffrement ne sont jamais envoyées à nos serveurs</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  La clé de déchiffrement est placée dans le fragment de l’URL (après le #), qui n’est jamais transmis
                  aux serveurs. C’est ce qui garantit une véritable architecture zéro connaissance : nous ne pouvons
                  pas accéder à vos données.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Server className="w-8 h-8 mb-2 text-orange-600 dark:text-orange-400" />
                <CardTitle>Stockage Redis avec TTL</CardTitle>
                <CardDescription>Des données chiffrées, stockées dans Redis avec expiration automatique</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Seules les données chiffrées sont stockées dans Upstash Redis, avec une expiration automatique par
                  TTL. Aucune clé de chiffrement, aucune métadonnée ni aucune donnée en clair n’est jamais stockée
                  sur nos serveurs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Eye className="w-8 h-8 mb-2 text-orange-600 dark:text-orange-400" />
                <CardTitle>Autodestruction selon les lectures</CardTitle>
                <CardDescription>Suppression automatique une fois le nombre maximal de lectures atteint</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Fixez une limite de 1 à 10 lectures. Dès que le nombre maximal de lectures est atteint, les données
                  chiffrées sont supprimées immédiatement de Redis, sans récupération possible.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-6 h-6" />
                Détails techniques de sécurité
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Chiffrement AES-256-GCM</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Nous utilisons AES-256-GCM (Galois/Counter Mode), qui assure à la fois le chiffrement et
                  l’authentification. Chaque chiffrement utilise un vecteur d’initialisation (IV) unique de 96 bits
                  pour une sécurité maximale.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Web Crypto API</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Toutes les opérations cryptographiques passent par la Web Crypto API native du navigateur, qui
                  fournit un chiffrement et une génération de nombres aléatoires sûrs, accélérés par le matériel.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Aucun accès aux clés côté serveur</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Les clés de chiffrement sont générées dans votre navigateur et intégrées au fragment de l’URL. Les
                  fragments n’étant jamais envoyés aux serveurs, nous n’avons aucun accès aux clés de déchiffrement.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Expiration automatique par TTL</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Redis fait expirer et supprime automatiquement les données chiffrées selon leur TTL. Aucun nettoyage
                  manuel ni maintenance n’est nécessaire.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Le parcours de sécurité, étape par étape</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                      1
                    </div>
                    <div className="flex-1">
                      <strong>Votre navigateur génère une clé AES-256</strong>
                      <p className="text-sm text-gray-600 dark:text-gray-300">La Web Crypto API génère une clé cryptographiquement sûre</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                      2
                    </div>
                    <div className="flex-1">
                      <strong>Les données sont chiffrées dans votre navigateur</strong>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Chiffrement AES-256-GCM avec un IV unique</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                      3
                    </div>
                    <div className="flex-1">
                      <strong>Les données chiffrées sont envoyées à Redis</strong>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Seuls le texte chiffré et l’IV sont stockés, jamais la clé</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                      4
                    </div>
                    <div className="flex-1">
                      <strong>La clé est intégrée au fragment de l’URL</strong>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Le fragment (#) n’est jamais envoyé au serveur</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 text-white rounded-full flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#D2461E' }}>
                      5
                    </div>
                    <div className="flex-1">
                      <strong>Déchiffrement dans le navigateur du destinataire</strong>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Le navigateur du destinataire déchiffre avec la clé de l’URL</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Bonnes pratiques</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Toujours utiliser HTTPS</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Partagez toujours vos liens en HTTPS pour éviter les attaques de l’homme du milieu sur les données chiffrées.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Des durées d’expiration courtes</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Choisissez la durée d’expiration la plus courte possible pour réduire la fenêtre d’exposition.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Des liens à usage unique</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Limitez le partage à 1 lecture pour une sécurité maximale, surtout pour des identifiants très sensibles.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Partager l’URL complète</h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Vérifiez que vous partagez l’URL complète, fragment (#) compris : sans lui, le déchiffrement est impossible.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <Link href="/create">
              <Button size="lg" style={{ backgroundColor: '#D2461E' }} className="hover:opacity-90 text-white">
                Partager en toute sécurité
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
