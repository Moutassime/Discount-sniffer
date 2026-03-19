'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Euro,
  Sparkles,
  ArrowRight,
  BarChart3,
  Users,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { toast } from 'sonner'
import Layout from '@/components/Layout'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'
import StatusBadge from '@/components/StatusBadge'
import Confetti from '@/components/Confetti'
import { SkeletonCard, SkeletonChart, Skeleton } from '@/components/Skeleton'

const mockAlerts = [
  { id: 1, site: 'Amazon.fr', code: 'CONCURENT15', discount: 15, savings: 500, validUntil: '48h', status: 'active' as const },
  { id: 2, site: 'Zalando.fr', code: 'FLASH20', discount: 20, savings: 750, validUntil: '24h', status: 'active' as const },
  { id: 3, site: 'Cdiscount.fr', code: 'PROMO10', discount: 10, savings: 300, validUntil: '72h', status: 'pending' as const },
  { id: 4, site: 'LaRedoute.fr', code: 'WEEKEND25', discount: 25, savings: 900, validUntil: '36h', status: 'active' as const },
]

const chartData = [
  { name: 'S1', value: 1200 },
  { name: 'S2', value: 1800 },
  { name: 'S3', value: 2200 },
  { name: 'S4', value: 3100 },
  { name: 'S5', value: 2800 },
  { name: 'S6', value: 3500 },
]

const kpis = [
  {
    label: 'CA récupéré / sem.',
    value: '2 450€',
    sub: '+15% vs sem. dernière',
    icon: TrendingUp,
    color: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-50 dark:bg-green-900/20',
  },
  {
    label: 'Temps économisé',
    value: '2h/sem.',
    sub: 'vs veille manuelle',
    icon: AlertCircle,
    color: 'text-yellow-600 dark:text-yellow-400',
    bg: 'bg-yellow-50 dark:bg-yellow-900/20',
  },
  {
    label: 'Sites scannés',
    value: '127',
    sub: '100+ sites FR actifs',
    icon: CheckCircle,
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    label: 'ROI ce mois',
    value: '1 840%',
    sub: '+20% vs PME moyenne',
    icon: TrendingUp,
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
  },
]

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [confetti, setConfetti] = useState(false)
  const [showAllAlerts, setShowAllAlerts] = useState(false)

  // Simulate initial data fetch
  React.useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(t)
  }, [])
  const topDeal = mockAlerts[1] // Zalando 750€ savings
  const otherAlerts = mockAlerts.filter((a) => a.id !== topDeal.id)
  const visibleAlerts = showAllAlerts ? otherAlerts : otherAlerts.slice(0, 2)

  const handleApply = (savings: number, label?: string) => {
    toast.success(`Code appliqué avec succès sur votre caisse Shopify !`, {
      description: label ? `${label} activé` : undefined,
    })
    if (savings >= 500) {
      setConfetti(true)
      toast.success(`+${savings}€ tracké !`, { description: 'Excellent travail !' })
      setTimeout(() => setConfetti(false), 3000)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="mb-8 flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-8 w-52" />
            <Skeleton className="h-4 w-72" />
          </div>
          <Skeleton className="h-9 w-44 rounded-full" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[0,1,2,3].map((i) => <SkeletonCard key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SkeletonChart />
          <div className="space-y-3">
            <Skeleton className="h-6 w-40 mb-4" />
            {[0,1,2].map((i) => <SkeletonCard key={i} className="py-3" />)}
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <Confetti active={confetti} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Bonjour, ParisFashion
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            CA 200k€ · Plan Pro · 127 sites surveilles
          </p>
        </div>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm animate-pulse">
          <Sparkles size={15} />
          +2 450€ récupérés cette semaine
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map(({ label, value, sub, icon: Icon, color, bg }) => (
          <AppCard key={label} className="p-4">
            <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{sub}</p>
          </AppCard>
        ))}
      </div>

      {/* TOP DEAL */}
      <div className="mb-8 border-2 border-green-500 rounded-xl overflow-hidden bg-gradient-to-br from-green-50 to-white dark:from-green-900/20 dark:to-gray-800 shadow-sm">
        <div className="flex items-center justify-between px-5 py-3 bg-green-500">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-white" />
            <span className="text-white font-bold text-sm tracking-wide uppercase">Top Deal</span>
          </div>
          <span className="text-green-100 text-xs">Meilleure économie détectée</span>
        </div>
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Link href={`/alert/${topDeal.id}`} className="text-2xl font-bold text-gray-900 dark:text-white mb-1 hover:underline inline-block">{topDeal.site}</Link>
            <p className="font-mono text-2xl font-bold text-[#1E40AF] dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg inline-block mb-3">
              {topDeal.code}
            </p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-4">
              -{topDeal.discount}% de réduction
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-gray-500 dark:text-gray-400 mb-1">
                  <Euro size={13} />
                  <span className="text-xs">CA estimé / sem.</span>
                </div>
                <p className="font-bold text-gray-900 dark:text-white">+{topDeal.savings}€</p>
              </div>
              <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-gray-500 dark:text-gray-400 mb-1">
                  <Clock size={13} />
                  <span className="text-xs">Expire dans</span>
                </div>
                <p className="font-bold text-red-600 dark:text-red-400">{topDeal.validUntil}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center text-center gap-4">
            <AppButton
              variant="success"
              size="lg"
              className="w-full"
              onClick={() => handleApply(topDeal.savings, topDeal.code)}
            >
              <CheckCircle size={20} />
              Appliquer maintenant
            </AppButton>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Application en 1 clic sur votre caisse Shopify
            </p>
          </div>
        </div>
      </div>

      {/* Chart + Other Alerts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Chart */}
        <AppCard>
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
            CA récupéré (6 semaines)
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Evolution en euros</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} width={50} tickFormatter={(v) => `${v}€`} />
                <Tooltip
                  formatter={(val: number) => [`${val}€`, 'CA récupéré']}
                  contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }}
                />
                <Bar dataKey="value" fill="#10B981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AppCard>

        {/* Other Alerts */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">
              Autres alertes ({otherAlerts.length})
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {visibleAlerts.map((alert, i) => (
              <div
                key={alert.id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-between gap-4 transition-all duration-200 hover:shadow-sm hover:border-gray-300 dark:hover:border-gray-600"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <Link href={`/alert/${alert.id}`} className="flex-1 min-w-0 cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                      {alert.site}
                    </span>
                    <StatusBadge status={alert.status} />
                  </div>
                  <span className="font-mono text-sm font-bold text-[#1E40AF] dark:text-blue-400">
                    {alert.code}
                  </span>
                  <span className="ml-2 text-sm font-semibold text-green-600 dark:text-green-400">
                    -{alert.discount}%
                  </span>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Euro size={11} />
                      +{alert.savings}€/sem.
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Clock size={11} />
                      {alert.validUntil}
                    </span>
                  </div>
                </Link>
                <AppButton
                  variant="success"
                  size="sm"
                  onClick={() => handleApply(alert.savings, alert.code)}
                >
                  Appliquer
                </AppButton>
              </div>
            ))}
            {!showAllAlerts && otherAlerts.length > 2 && (
              <button
                onClick={() => setShowAllAlerts(true)}
                className="text-sm text-[#1E40AF] dark:text-blue-400 font-medium hover:underline text-center py-2"
              >
                Voir + ({otherAlerts.length - 2} alerte{otherAlerts.length - 2 > 1 ? 's' : ''} supplémentaire{otherAlerts.length - 2 > 1 ? 's' : ''})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/competitors">
          <div className="bg-gradient-to-br from-[#1E40AF] to-blue-700 rounded-xl p-5 text-white cursor-pointer hover:opacity-90 transition-opacity flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Users size={18} />
                <span className="font-semibold">Ajouter des concurrents</span>
              </div>
              <p className="text-blue-100 text-sm">Surveillez plus de sites</p>
            </div>
            <ArrowRight size={20} className="text-blue-200" />
          </div>
        </Link>
        <Link href="/analytics">
          <div className="bg-gradient-to-br from-[#10B981] to-emerald-600 rounded-xl p-5 text-white cursor-pointer hover:opacity-90 transition-opacity flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <BarChart3 size={18} />
                <span className="font-semibold">Voir les analytics</span>
              </div>
              <p className="text-emerald-100 text-sm">Analysez votre ROI</p>
            </div>
            <ArrowRight size={20} className="text-emerald-200" />
          </div>
        </Link>
      </div>
    </Layout>
  )
}
