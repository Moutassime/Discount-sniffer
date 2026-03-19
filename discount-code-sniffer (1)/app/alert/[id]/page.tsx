'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { use } from 'react'
import { Clock, CheckCircle, Copy, TrendingUp, Users, Euro, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'
import Layout from '@/components/Layout'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'
import StatusBadge from '@/components/StatusBadge'
import Confetti from '@/components/Confetti'

const alertsData = [
  { id: '1', site: 'Amazon.fr', code: 'CONCURENT15', discount: 15, savings: 500, validUntil: '48h', status: 'active' as const, description: 'Code exclusif détecté sur Amazon.fr pour la catégorie Mode & Chaussures.' },
  { id: '2', site: 'Zalando.fr', code: 'FLASH20', discount: 20, savings: 750, validUntil: '24h', status: 'active' as const, description: 'Code flash détecté sur Zalando.fr. Offre limitée dans le temps, agissez vite.' },
  { id: '3', site: 'Cdiscount.fr', code: 'PROMO10', discount: 10, savings: 300, validUntil: '72h', status: 'pending' as const, description: 'Code promotionnel en cours de validation sur Cdiscount.fr.' },
  { id: '4', site: 'LaRedoute.fr', code: 'WEEKEND25', discount: 25, savings: 900, validUntil: '36h', status: 'active' as const, description: 'Code week-end détecté sur LaRedoute.fr. Très forte réduction, priorité haute.' },
]

const timeline = [
  { label: 'Code détecté automatiquement', time: 'Il y a 2h', done: true },
  { label: 'Validation par notre algorithme', time: 'Il y a 1h 45min', done: true },
  { label: 'Alerte envoyée', time: 'Il y a 1h 40min', done: true },
  { label: 'Monitoring continu actif', time: 'En cours', done: false },
]

export default function AlertDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const alert = alertsData.find((a) => a.id === id) ?? alertsData[0]
  const [copied, setCopied] = useState(false)
  const [confetti, setConfetti] = useState(false)

  const copyCode = async () => {
    await navigator.clipboard.writeText(alert.code)
    setCopied(true)
    toast.success('Code copié dans le presse-papier !')
    setTimeout(() => setCopied(false), 2000)
  }

  const applyCode = () => {
    toast.success(`Code ${alert.code} appliqué sur votre caisse Shopify !`)
    if (alert.savings >= 500) {
      setConfetti(true)
      toast.success(`+${alert.savings}€ tracké !`, { description: 'Excellent !' })
      setTimeout(() => setConfetti(false), 3000)
    }
  }

  return (
    <Layout>
      <Confetti active={confetti} />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mb-6" aria-label="Fil d'Ariane">
        <Link href="/dashboard" className="hover:text-gray-900 dark:hover:text-white transition-colors">
          Dashboard
        </Link>
        <ChevronRight size={14} />
        <span>Alertes</span>
        <ChevronRight size={14} />
        <span className="text-gray-900 dark:text-white font-medium">{alert.site}</span>
      </nav>

      {/* Title */}
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{alert.site}</h1>
        <StatusBadge status={alert.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Code Info */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <AppCard>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Code promo détecté</p>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-4xl font-bold text-[#1E40AF] dark:text-blue-400">
                {alert.code}
              </span>
              <button
                onClick={copyCode}
                aria-label="Copier le code"
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all text-gray-500 hover:text-gray-900 dark:hover:text-white"
              >
                {copied ? <CheckCircle size={18} className="text-green-500" /> : <Copy size={18} />}
              </button>
            </div>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-4">
              -{alert.discount}% de réduction
            </p>
            <div className="flex items-center gap-2 text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-4 py-2.5 rounded-lg inline-flex w-fit mb-4">
              <Clock size={16} />
              <span className="font-semibold text-sm">Expire dans {alert.validUntil}</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{alert.description}</p>
          </AppCard>

          {/* Timeline */}
          <AppCard>
            <h2 className="font-semibold text-gray-900 dark:text-white mb-5">
              Historique d&apos;activité
            </h2>
            <div className="relative flex flex-col gap-0">
              {timeline.map((item, i) => (
                <div key={i} className="flex items-start gap-4 pb-5 relative">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${
                        item.done
                          ? 'bg-green-500'
                          : 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-500'
                      }`}
                    >
                      {item.done ? (
                        <CheckCircle size={14} className="text-white" />
                      ) : (
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                      )}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gray-200 dark:bg-gray-700 mt-1 min-h-4" />
                    )}
                  </div>
                  <div className="pt-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </AppCard>
        </div>

        {/* Right: Impact & CTA */}
        <div className="flex flex-col gap-4">
          <AppCard className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-gray-800 border-blue-200 dark:border-blue-700">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Impact estimé</h2>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Euro size={16} className="text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">CA récupéré / sem.</p>
                  <p className="font-bold text-gray-900 dark:text-white">+{alert.savings}€</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <TrendingUp size={16} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Taux de conversion</p>
                  <p className="font-bold text-gray-900 dark:text-white">+12%</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Users size={16} className="text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Clients touchés</p>
                  <p className="font-bold text-gray-900 dark:text-white">~450</p>
                </div>
              </div>
            </div>
          </AppCard>

          <AppButton variant="success" size="lg" className="w-full" onClick={applyCode}>
            <CheckCircle size={20} />
            Appliquer maintenant
          </AppButton>
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Application en 1 clic sur votre caisse Shopify
          </p>

          <Link
            href="/dashboard"
            className="text-sm text-center text-[#1E40AF] dark:text-blue-400 hover:underline font-medium"
          >
            Retour au dashboard
          </Link>
        </div>
      </div>
    </Layout>
  )
}
