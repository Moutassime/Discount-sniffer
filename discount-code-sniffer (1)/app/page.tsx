'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Bell,
  Zap,
  Users,
  CheckCircle,
  Star,
  ArrowRight,
  TrendingUp,
  Clock,
  ShieldCheck,
  AlertTriangle,
  X,
  BarChart3,
  Euro,
} from 'lucide-react'

const testimonials = [
  {
    name: 'Sophie Leroy',
    shop: 'Mode & Chic Paris',
    ca: '210k€ CA',
    text: 'On perdait 2h/semaine a surveiller manuellement Zalando et Asos. Maintenant on recoit une alerte en 2 minutes. Notre CA a progressé de 11% ce mois.',
    saving: '+1 890€/mois',
    rating: 5,
  },
  {
    name: 'Marc Dumont',
    shop: 'TechGadgets FR',
    ca: '340k€ CA',
    text: "Competitor Price Tracker Pro ne detectait que les prix produits, pas les codes flash ephemeres. Ici on capte des codes 24h avant nos rivaux sur Amazon et Cdiscount.",
    saving: '+3 060€/mois',
    rating: 5,
  },
  {
    name: 'Aurelie Bernard',
    shop: 'Sneakers Station',
    ca: '185k€ CA',
    text: "ROI de 1 840% des le premier mois. On avait essaye Honey mais c est du B2C. La, c est fait pour nous les boutiques Shopify.",
    saving: '+1 665€/mois',
    rating: 5,
  },
]

const steps = [
  {
    icon: Zap,
    title: 'Connectez Shopify',
    desc: 'OAuth en 1 clic. Aucune compétence technique requise. Moins de 2 minutes.',
    color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    num: '01',
  },
  {
    icon: Users,
    title: 'Selectionnez vos concurrents',
    desc: 'Choisissez parmi 100+ sites FR (Amazon, Cdiscount, Zalando...) selon votre secteur.',
    color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    num: '02',
  },
  {
    icon: Bell,
    title: 'Recevez vos alertes',
    desc: 'Notification immediate des qu un code promo concurrent est detecte. Application en 1 clic.',
    color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    num: '03',
  },
]

const competitors = [
  {
    name: 'Competitor Price Tracker Pro',
    price: '$1.99/mois',
    limit: 'Prix produits uniquement (5 sites max). Pas de codes promo. Pas de auto-apply.',
    us: false,
  },
  {
    name: 'Honey / Rakuten',
    price: 'Gratuit B2C',
    limit: 'Concu pour les acheteurs, pas les boutiques Shopify. Aucune veille concurrents.',
    us: false,
  },
  {
    name: 'Surveillance manuelle',
    price: '2h/semaine',
    limit: 'Rate 80% des codes temporaires. Chronophage. Pas de reaction temps reel.',
    us: false,
  },
  {
    name: 'Discount Code Sniffer',
    price: 'Des 9€/mois',
    limit: 'Codes flash FR 100+ sites + auto-apply checkout + rev share savings dashboard.',
    us: true,
  },
]

const kpis = [
  { value: '93 000', label: 'boutiques Shopify FR actives', sub: '+17% en 2026', icon: TrendingUp, color: 'text-blue-500' },
  { value: '77%', label: 'abandons panier causes par promos rivaux', sub: 'Source Rakuten 2026', icon: AlertTriangle, color: 'text-red-500' },
  { value: '+500€', label: 'savings/mois generes en moyenne', sub: 'Seuil rev share', icon: Euro, color: 'text-green-500' },
  { value: '< 2 min', label: "activation Shopify", sub: 'Zero competence technique', icon: Clock, color: 'text-purple-500' },
]

export default function Landing() {
  const [ca, setCa] = useState(200)
  const savings = Math.round(ca * 1000 * 0.06)
  const commission = Math.round(savings * 0.03)
  const net = savings - commission - 29

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 font-sans">

      {/* NAV */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5 font-bold text-gray-900 dark:text-white">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow-sm">
              <Bell size={16} className="text-white" />
            </div>
            <span className="text-sm sm:text-base">Discount Code Sniffer</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-300">
            <Link href="/pricing" className="hover:text-gray-900 dark:hover:text-white transition-colors font-medium">Tarifs</Link>
            <Link href="/integrations" className="hover:text-gray-900 dark:hover:text-white transition-colors font-medium">Integrations</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/auth" className="text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium hidden sm:block">
              Connexion
            </Link>
            <Link
              href="/auth"
              className="bg-[#1E40AF] hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm"
            >
              Essai 14j gratuit
            </Link>
          </div>
        </div>
      </header>

      {/* URGENCY BANNER */}
      <div className="bg-red-600 text-white text-center py-2.5 px-4 text-sm font-medium">
        <AlertTriangle size={14} className="inline mr-2 mb-0.5" />
        <strong>77% de vos paniers abandonnés</strong> sont causés par des promos concurrentes non détectées — agissez maintenant.
      </div>

      {/* HERO */}
      <section className="bg-gradient-to-b from-blue-50 dark:from-blue-950/40 via-blue-50/50 dark:via-blue-950/20 to-white dark:to-gray-950 pt-16 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-8 border border-blue-200 dark:border-blue-700">
            <Zap size={14} />
            Scan automatique toutes les 2h — 100+ sites FR
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6 text-balance">
            Vos concurrents ont des codes promo.{' '}
            <span className="text-[#1E40AF] dark:text-blue-400">Vous le savez en 2 minutes.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-4 max-w-2xl mx-auto leading-relaxed">
            Pour les boutiques Shopify FR (CA 200k-500k€) qui perdent <strong>2h/semaine</strong> et <strong>10% de CA</strong> faute de veille promo concurrente — Discount Code Sniffer detecte les codes flash sur 100+ sites et les applique automatiquement.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-10">
            Contrairement a Competitor Price Tracker Pro ($1.99) qui ne suit que les prix produits sur 5 sites, on capte les <strong>codes promo ephemeres FR</strong> avec auto-apply checkout.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth"
              className="inline-flex items-center justify-center gap-2 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold px-8 py-3.5 rounded-xl text-base transition-all shadow-md hover:shadow-lg"
            >
              <CheckCircle size={20} />
              Demarrer gratuitement 14 jours
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 font-semibold px-8 py-3.5 rounded-xl text-base transition-all"
            >
              Voir la demo live
              <ArrowRight size={18} />
            </Link>
          </div>
          <p className="mt-5 text-sm text-gray-400 flex flex-wrap items-center justify-center gap-4">
            <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-green-500" /> Sans carte bancaire</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-green-500" /> Annulez a tout moment</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-green-500" /> Conforme RGPD</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-green-500" /> Shopify natif</span>
          </p>
        </div>
      </section>

      {/* KPI CARDS — chiffres du dossier */}
      <section className="py-14 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5">
          {kpis.map(({ value, label, sub, icon: Icon, color }) => (
            <div key={label} className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 text-center hover:border-gray-200 dark:hover:border-gray-600 hover:shadow-sm transition-all">
              <Icon size={24} className={`${color} mx-auto mb-3`} />
              <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-snug">{label}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 italic">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPARATEUR CONCURRENTS */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3 text-balance">
              Pourquoi pas Competitor Price Tracker ou Honey ?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              Ces outils ne sont pas faits pour la veille codes promo B2B Shopify. Voici pourquoi.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-700 dark:text-gray-300">Solution</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-700 dark:text-gray-300">Prix</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-700 dark:text-gray-300">Limitation</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map(({ name, price, limit, us }) => (
                  <tr
                    key={name}
                    className={`border-b last:border-0 border-gray-100 dark:border-gray-700 transition-colors ${
                      us ? 'bg-green-50 dark:bg-green-900/20' : 'hover:bg-gray-50 dark:hover:bg-gray-700/30'
                    }`}
                  >
                    <td className="px-5 py-4 font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      {us ? (
                        <CheckCircle size={16} className="text-green-500 shrink-0" />
                      ) : (
                        <X size={16} className="text-red-400 shrink-0" />
                      )}
                      {name}
                    </td>
                    <td className="px-5 py-4 text-gray-600 dark:text-gray-400 font-medium">{price}</td>
                    <td className={`px-5 py-4 leading-snug ${us ? 'text-green-700 dark:text-green-400 font-semibold' : 'text-gray-500 dark:text-gray-400'}`}>
                      {limit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-balance">
              Comment ca marche ?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
              En 3 etapes simples, votre boutique surveille automatiquement la concurrence et recupere le CA perdu.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map(({ icon: Icon, title, desc, color, num }) => (
              <div key={title} className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-7 border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all text-center relative">
                <span className="absolute top-5 right-5 text-5xl font-black text-gray-100 dark:text-gray-700 leading-none select-none">{num}</span>
                <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-5`}>
                  <Icon size={26} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI CALCULATOR */}
      <section className="py-16 px-4 bg-[#1E40AF]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3 text-balance">
              Combien allez-vous recuperer ce mois-ci ?
            </h2>
            <p className="text-blue-200 text-sm">Basé sur les stats Rakuten 2026 : 6% CA moyen recuperable via codes promo</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Votre CA mensuel</span>
              <span className="text-xl font-extrabold text-gray-900 dark:text-white">{ca}k€</span>
            </div>
            <input
              type="range"
              min={50}
              max={500}
              step={10}
              value={ca}
              onChange={(e) => setCa(Number(e.target.value))}
              className="w-full accent-[#1E40AF] mb-6 h-2"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">CA recuperable/mois</p>
                <p className="text-2xl font-extrabold text-green-600 dark:text-green-400">+{savings.toLocaleString('fr-FR')}€</p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Commission 3% + 29€</p>
                <p className="text-2xl font-extrabold text-[#1E40AF] dark:text-blue-400">{(commission + 29).toLocaleString('fr-FR')}€</p>
              </div>
              <div className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Vous gardez</p>
                <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">+{net.toLocaleString('fr-FR')}€</p>
              </div>
            </div>
            <Link
              href="/auth"
              className="flex items-center justify-center gap-2 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm w-full"
            >
              <CheckCircle size={18} />
              Recuperer ces {savings.toLocaleString('fr-FR')}€ maintenant — 14j gratuits
            </Link>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-20 px-4 bg-white dark:bg-gray-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 text-balance">
              Des PME Shopify FR temoignent
            </h2>
            <p className="text-gray-500 dark:text-gray-400">93 000 boutiques Shopify en France. Les notres recuperent du CA chaque semaine.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, shop, ca: shopCa, text, saving, rating }) => (
              <div key={name} className="bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-7 hover:shadow-sm transition-all flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {Array.from({ length: rating }).map((_, i) => (
                      <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-xs text-green-600 dark:text-green-400 font-bold bg-green-100 dark:bg-green-900/30 px-2.5 py-1 rounded-full">
                    {saving}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-5 italic flex-1">&ldquo;{text}&rdquo;</p>
                <div className="flex items-center gap-3 border-t border-gray-200 dark:border-gray-700 pt-4">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{shop} · {shopCa}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONFIANCE RGPD */}
      <section className="py-10 px-4 bg-gray-50 dark:bg-gray-900 border-y border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500 dark:text-gray-400">
          {[
            { icon: ShieldCheck, label: 'Conforme RGPD 2026' },
            { icon: CheckCircle, label: 'Donnees publiques uniquement' },
            { icon: BarChart3, label: 'Dashboard savings en temps reel' },
            { icon: Zap, label: '100+ sites FR scannés' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon size={16} className="text-[#1E40AF] dark:text-blue-400" />
              <span className="font-medium">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 px-4 bg-[#1E40AF]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5 text-balance">
            Pret a recuperer votre CA perdu ?
          </h2>
          <p className="text-blue-200 mb-3 leading-relaxed">
            Des 9€/mois + 3% rev share sur vos gains reels. Vous ne payez que si ca marche.
          </p>
          <p className="text-blue-300 text-sm mb-10">Sans engagement · Resultats en 48h · Activation Shopify en 2 minutes</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth"
              className="inline-flex items-center justify-center gap-2 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold px-8 py-3.5 rounded-xl text-base transition-all shadow-md"
            >
              <CheckCircle size={20} />
              Demarrer gratuitement
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 border border-white/40 text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-xl text-base transition-all"
            >
              Voir tous les plans
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow">
                <Bell size={15} className="text-white" />
              </div>
              <span className="text-white font-bold">Discount Code Sniffer</span>
            </div>
            <div className="flex flex-wrap gap-6 text-sm justify-center">
              <Link href="/pricing" className="hover:text-white transition-colors">Tarifs</Link>
              <Link href="/integrations" className="hover:text-white transition-colors">Integrations</Link>
              <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
              <Link href="/auth" className="hover:text-white transition-colors">Connexion</Link>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <p>&copy; 2026 Discount Code Sniffer. Tous droits reserves.</p>
            <div className="flex gap-4">
              <span className="hover:text-white cursor-pointer transition-colors">Politique de confidentialite</span>
              <span className="hover:text-white cursor-pointer transition-colors">CGU</span>
              <span className="hover:text-white cursor-pointer transition-colors">RGPD</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
