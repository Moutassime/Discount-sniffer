'use client'

import React, { useState } from 'react'
import { CheckCircle, ExternalLink, Settings, Zap } from 'lucide-react'
import { toast } from 'sonner'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import Layout from '@/components/Layout'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'
import StatusBadge from '@/components/StatusBadge'

const revenueData = [
  { name: 'Jan', value: 80 },
  { name: 'Fév', value: 110 },
  { name: 'Mar', value: 150 },
]

const comingSoon = [
  { name: 'Google Analytics', desc: 'Suivez le trafic généré par les codes promo' },
  { name: 'Mailchimp', desc: 'Envoyez des campagnes email automatiques' },
  { name: 'Zapier', desc: 'Automatisez vos workflows sans code' },
  { name: 'Notion', desc: 'Synchronisez vos rapports dans Notion' },
]

export default function Integrations() {
  const [testMode, setTestMode] = useState(true)
  const [slackConnected, setSlackConnected] = useState(false)

  const handleConfigure = (name: string) => {
    toast.success(`Configuration ${name} ouverte`)
  }

  const connectSlack = () => {
    setSlackConnected(true)
    toast.success('Slack connecté avec succès !', {
      description: 'Vous recevrez désormais les alertes sur Slack.',
    })
  }

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Intégrations</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Connectez vos outils préférés pour maximiser votre ROI
        </p>
      </div>

      {/* Top 3 integrations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Shopify */}
        <AppCard className="border-green-300 dark:border-green-600">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
              <span className="text-white text-xl font-bold">S</span>
            </div>
            <StatusBadge status="connected" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-0.5">Shopify</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">ParisFashion Store</p>
          <div className="flex gap-4 mb-4">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900 dark:text-white">1 234</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">produits</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900 dark:text-white">200k€</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">CA annuel</p>
            </div>
          </div>
          <AppButton variant="outline" size="sm" className="w-full" onClick={() => handleConfigure('Shopify')}>
            <Settings size={14} />
            Configurer
          </AppButton>
        </AppCard>

        {/* Stripe */}
        <AppCard className="border-blue-300 dark:border-blue-600">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <span className="text-white text-xl font-bold">S</span>
            </div>
            <StatusBadge status="connected" />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-0.5">Stripe</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Paiements actifs</p>
          <div className="flex gap-4 mb-4">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900 dark:text-white">450</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">transactions/mois</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900 dark:text-white">29€</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">plan actuel</p>
            </div>
          </div>
          <AppButton variant="outline" size="sm" className="w-full" onClick={() => handleConfigure('Stripe')}>
            <Settings size={14} />
            Configurer
          </AppButton>
        </AppCard>

        {/* Slack */}
        <AppCard>
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Zap size={22} className="text-white" />
            </div>
            <StatusBadge status={slackConnected ? 'connected' : 'disconnected'} />
          </div>
          <h3 className="font-bold text-gray-900 dark:text-white mb-0.5">Slack</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {slackConnected ? 'Alertes activées sur #promo-alerts' : 'Recevez les alertes en temps réel'}
          </p>
          {!slackConnected ? (
            <AppButton variant="primary" size="sm" className="w-full" onClick={connectSlack}>
              Connecter Slack
            </AppButton>
          ) : (
            <AppButton variant="outline" size="sm" className="w-full" onClick={() => handleConfigure('Slack')}>
              <Settings size={14} />
              Configurer
            </AppButton>
          )}
        </AppCard>
      </div>

      {/* Test mode toggle */}
      <AppCard className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Mode test (7 jours)</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Simuler des codes sans les appliquer en caisse — idéal pour valider votre configuration
            </p>
          </div>
          <button
            role="switch"
            aria-checked={testMode}
            onClick={() => {
              setTestMode(!testMode)
              toast(testMode ? 'Mode test désactivé' : 'Mode test activé — aucun code appliqué en caisse')
            }}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              testMode ? 'bg-[#1E40AF]' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
                testMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
        {testMode && (
          <div className="mt-3 flex items-center gap-2 text-sm text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-lg px-3 py-2">
            <CheckCircle size={14} />
            Mode test actif — les codes sont détectés mais non appliqués en caisse
          </div>
        )}
      </AppCard>

      {/* Revenue share mini-graph */}
      <AppCard className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Votre commission mensuelle</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              3% du CA généré par les codes appliqués · Payé via Stripe
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">150€</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">ce mois-ci</p>
          </div>
        </div>
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} width={40} tickFormatter={(v) => `${v}€`} />
              <Tooltip formatter={(val: number) => [`${val}€`, 'Commission']} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="value" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981', r: 3, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </AppCard>

      {/* Coming soon */}
      <div>
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
          Prochaines intégrations
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {comingSoon.map(({ name, desc }) => (
            <AppCard key={name} className="flex items-center gap-4 p-4 opacity-75">
              <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center shrink-0">
                <ExternalLink size={18} className="text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-medium text-sm text-gray-900 dark:text-white">{name}</span>
                  <StatusBadge status="soon" />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{desc}</p>
              </div>
            </AppCard>
          ))}
        </div>
      </div>
    </Layout>
  )
}
