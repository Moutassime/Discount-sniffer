'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { CheckCircle, ChevronDown, ChevronUp } from 'lucide-react'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'
import { Bell } from 'lucide-react'

const faqs = [
  {
    q: 'Comment fonctionne le revenue share ?',
    a: 'En plus du forfait mensuel de 29€, nous prélevons 3% sur le CA directement généré par les codes appliqués via notre plateforme. Exemple : si 6 000€ de CA proviennent de codes concurrents ce mois-ci, vous payez 29€ + 180€ = 209€. Vous gardez 5 820€.',
  },
  {
    q: 'Puis-je annuler à tout moment ?',
    a: 'Oui, sans engagement ni frais de résiliation. Votre accès est maintenu jusqu\'à la fin de la période facturée.',
  },
  {
    q: 'Comment se passe l\'intégration Shopify ?',
    a: 'L\'activation prend moins de 2 minutes : connectez votre boutique via OAuth Shopify, sélectionnez vos concurrents et c\'est prêt. Aucune compétence technique requise.',
  },
  {
    q: 'Est-ce légal de surveiller les codes promo concurrents ?',
    a: 'Oui. Nous scannons uniquement les pages publiques des sites (codes promotionnels affichés en clair). Aucune technique d\'intrusion n\'est utilisée. Nos activités sont conformes au RGPD et aux CGU des sites surveillés.',
  },
  {
    q: 'Quel support est disponible ?',
    a: 'Plan Starter : support email (réponse sous 48h). Plan Pro : support prioritaire (réponse sous 4h). Plan Enterprise : account manager dédié avec SLA garanti.',
  },
]

const starterFeatures = [
  '30 sites surveillés',
  '5 alertes par mois',
  'Scan toutes les 24h',
  'Support email',
  'Dashboard basique',
]

const proFeatures = [
  '100 sites surveillés',
  'Alertes illimitées',
  'Scan toutes les 2h',
  'Support prioritaire (< 4h)',
  'Application automatique des codes',
  'Analytics avancées',
  'Export CSV/PDF',
  'Intégration Slack',
]

const enterpriseFeatures = [
  'Sites illimités',
  'Alertes illimitées',
  'Scan en temps réel',
  'Account manager dédié',
  'API access',
  'SLA garanti',
  'Onboarding personnalisé',
  'Rapport mensuel dédié',
]

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [ca, setCa] = useState(200)

  const roi = Math.round(ca * 0.09 * 12)
  const lost = Math.round(ca * 1000 * 0.06)
  const commission = Math.round(ca * 1000 * 0.06 * 0.03)
  const monthly = 29 + commission

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-gray-900 dark:text-white">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
              <Bell size={16} className="text-white" />
            </div>
            <span>Discount Code Sniffer</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/auth" className="text-sm text-gray-600 dark:text-gray-300 font-medium hover:text-gray-900 dark:hover:text-white">
              Connexion
            </Link>
            <Link href="/dashboard">
              <AppButton variant="primary" size="sm">Dashboard</AppButton>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3 text-balance">
            Tarifs transparents
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 text-pretty mb-4">
            Sans engagement · Annulez quand vous voulez · Essai 14 jours gratuit
          </p>
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium">
            <CheckCircle size={14} />
            Vous ne payez le rev share que sur vos gains reels — si vous ne gagnez rien, vous ne payez que 9€
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {/* Starter */}
          <AppCard>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Starter</p>
            <div className="flex items-end gap-1 mb-1">
              <span className="text-4xl font-extrabold text-gray-900 dark:text-white">9€</span>
              <span className="text-gray-500 dark:text-gray-400 mb-1">/mois</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Pour tester — sans rev share</p>
            <Link href="/auth">
              <AppButton variant="outline" size="md" className="w-full mb-6">
                Commencer a 9€/mois
              </AppButton>
            </Link>
            <ul className="flex flex-col gap-2.5">
              {starterFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle size={16} className="text-green-500 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </AppCard>

          {/* Pro */}
          <AppCard className="border-2 border-[#1E40AF] dark:border-blue-500 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-[#1E40AF] text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                Recommandé
              </span>
            </div>
            <p className="text-sm font-semibold text-[#1E40AF] dark:text-blue-400 uppercase tracking-widest mb-2">Pro</p>
            <div className="flex items-end gap-1 mb-0.5">
              <span className="text-4xl font-extrabold text-gray-900 dark:text-white">29€</span>
              <span className="text-gray-500 dark:text-gray-400 mb-1">/mois</span>
            </div>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xs text-gray-500 dark:text-gray-400">348€/an</span>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold px-2 py-0.5 rounded-full">
                -20% annuel
              </span>
            </div>

            {/* ROI Slider */}
            <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-xl p-4">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 mb-3">
                Calculez votre ROI
              </p>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600 dark:text-gray-400">CA mensuel</span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">{ca}k€</span>
              </div>
              <input
                type="range"
                min={50}
                max={500}
                step={10}
                value={ca}
                onChange={(e) => setCa(Number(e.target.value))}
                className="w-full accent-[#1E40AF] mb-3"
              />
              <div className="flex flex-col gap-1.5">
                <p className="text-xs font-semibold text-green-700 dark:text-green-400">
                  ROI estimé : +{roi.toLocaleString('fr-FR')}€/an
                </p>
                <p className="text-xs text-red-600 dark:text-red-400">
                  Sans app : -{lost.toLocaleString('fr-FR')}€ perdus estimés/mois
                </p>
              </div>
            </div>

            <Link href="/auth">
              <AppButton variant="success" size="lg" className="w-full mb-6">
                <CheckCircle size={18} />
                Démarrer 14j gratuits
              </AppButton>
            </Link>
            <ul className="flex flex-col gap-2.5">
              {proFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle size={16} className="text-[#1E40AF] dark:text-blue-400 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </AppCard>

          {/* Enterprise */}
          <AppCard>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Enterprise</p>
            <div className="flex items-end gap-1 mb-1">
              <span className="text-3xl font-extrabold text-gray-900 dark:text-white">Sur devis</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Pour les grandes enseignes</p>
            <a href="mailto:contact@discountcodesniffer.com">
              <AppButton variant="outline" size="md" className="w-full mb-6">
                Nous contacter
              </AppButton>
            </a>
            <ul className="flex flex-col gap-2.5">
              {enterpriseFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle size={16} className="text-green-500 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </AppCard>
        </div>

        {/* Revenue share explanation */}
        <AppCard className="mb-16 bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800 border-blue-200 dark:border-blue-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Le modèle 3% revenue share
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
            Notre tarif Pro est <strong>29€/mois</strong> + <strong>3% sur le CA directement généré</strong> par les codes appliqués via Discount Code Sniffer. Vous ne payez que sur vos gains réels.
          </p>
          <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-4 mb-4">
            <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Exemple pour {ca}k€ CA mensuel :
            </p>
            <div className="flex flex-col gap-1 text-sm">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Forfait mensuel</span>
                <span>29€</span>
              </div>
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>3% sur CA codes ({lost.toLocaleString('fr-FR')}€)</span>
                <span>{commission.toLocaleString('fr-FR')}€</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 dark:text-white border-t border-gray-200 dark:border-gray-600 pt-1 mt-1">
                <span>Total mensuel</span>
                <span>{monthly.toLocaleString('fr-FR')}€</span>
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-2 rounded-full text-sm font-semibold">
            <CheckCircle size={16} />
            Vous gardez {(lost - commission).toLocaleString('fr-FR')}€ !
          </div>
        </AppCard>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Questions fréquentes
          </h2>
          <div className="flex flex-col gap-3 max-w-3xl mx-auto">
            {faqs.map((faq, i) => (
              <AppCard key={i} className="p-0 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  {faq.q}
                  {openFaq === i ? (
                    <ChevronUp size={16} className="text-gray-400 shrink-0 ml-4" />
                  ) : (
                    <ChevronDown size={16} className="text-gray-400 shrink-0 ml-4" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-3">
                    {faq.a}
                  </div>
                )}
              </AppCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
