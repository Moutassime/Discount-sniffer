'use client'

import React, { useState } from 'react'
import { Lock, Copy, CheckCircle, CreditCard, ExternalLink } from 'lucide-react'
import { toast } from 'sonner'
import Layout from '@/components/Layout'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'
import StatusBadge from '@/components/StatusBadge'

type TabKey = 'compte' | 'notifications' | 'integration' | 'facturation'

const tabs: { key: TabKey; label: string }[] = [
  { key: 'compte', label: 'Compte' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'integration', label: 'Intégration' },
  { key: 'facturation', label: 'Facturation' },
]

const invoices = [
  { date: '01/03/2026', amount: '209€', status: 'Payée' },
  { date: '01/02/2026', amount: '195€', status: 'Payée' },
  { date: '01/01/2026', amount: '178€', status: 'Payée' },
  { date: '01/12/2025', amount: '163€', status: 'Payée' },
  { date: '01/11/2025', amount: '149€', status: 'Payée' },
]

const notifItems = [
  { key: 'new_alerts', label: 'Nouvelles alertes', desc: 'Notification immédiate dès qu\'un code est détecté', defaultOn: true },
  { key: 'daily_summary', label: 'Email résumé quotidien', desc: 'Récapitulatif envoyé chaque matin à 8h', defaultOn: true },
  { key: 'slack', label: 'Notifications Slack', desc: 'Alertes envoyées dans votre canal Slack', defaultOn: false },
  { key: 'sms', label: 'SMS alertes urgentes', desc: 'SMS pour les codes avec réduction > 20%', defaultOn: false, pro: true },
]

type Preset = 'pme' | 'light' | 'pro'

const presets: { key: Preset; label: string; notifs: Record<string, boolean> }[] = [
  { key: 'pme', label: 'Preset PME', notifs: { new_alerts: true, daily_summary: true, slack: false, sms: false } },
  { key: 'light', label: 'Light', notifs: { new_alerts: true, daily_summary: false, slack: false, sms: false } },
  { key: 'pro', label: 'Pro', notifs: { new_alerts: true, daily_summary: true, slack: true, sms: true } },
]

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabKey>('compte')
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({
    shop: 'ParisFashion',
    email: 'admin@parisfashion.com',
    phone: '+33 6 12 34 56 78',
    sector: 'Mode / Sneakers',
  })
  const [notifs, setNotifs] = useState<Record<string, boolean>>({
    new_alerts: true, daily_summary: true, slack: false, sms: false,
  })

  const apiToken = 'dcs_live_abc123def456ghi789jkl'
  const webhookUrl = 'https://hooks.discountcodesniffer.com/v1/webhook/abc123'

  const copyToken = async () => {
    await navigator.clipboard.writeText(apiToken)
    setCopied(true)
    toast.success('Token copié !')
    setTimeout(() => setCopied(false), 2000)
  }

  const saveAccount = () => {
    toast.success('Paramètres sauvegardés !')
  }

  const applyPreset = (preset: Preset) => {
    const p = presets.find((x) => x.key === preset)
    if (p) {
      setNotifs(p.notifs)
      toast.success(`Preset "${p.label}" appliqué`)
    }
  }

  const toggleNotif = (key: string) => {
    setNotifs((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const alertsPerWeek = Object.values(notifs).filter(Boolean).length * 1.5
  const estimatedAlerts = Math.round(alertsPerWeek)

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Paramètres</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Gérez votre compte et vos préférences
        </p>
      </div>

      {/* Sub-nav tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1 mb-8 flex-wrap">
        {tabs.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex-1 min-w-fit py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === key
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Compte */}
      {activeTab === 'compte' && (
        <div className="flex flex-col gap-6 max-w-xl">
          <AppCard>
            <h2 className="font-semibold text-gray-900 dark:text-white mb-5">Informations boutique</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Nom de la boutique
                </label>
                <div className="relative">
                  <input
                    disabled
                    value={form.shop}
                    className="w-full px-4 py-2.5 pr-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-sm cursor-not-allowed"
                  />
                  <Lock size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <p className="text-xs text-gray-400 mt-1">Synchronisé depuis Shopify</p>
              </div>
              {[
                { key: 'email', label: 'Email', type: 'email', placeholder: 'admin@parisfashion.com' },
                { key: 'phone', label: 'Téléphone', type: 'tel', placeholder: '+33 6 00 00 00 00' },
                { key: 'sector', label: 'Secteur', type: 'text', placeholder: 'Mode / Sneakers' },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {label}
                  </label>
                  <input
                    type={type}
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    placeholder={placeholder}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              ))}
            </div>
            <div className="mt-5">
              <AppButton variant="primary" size="md" onClick={saveAccount}>
                Sauvegarder
              </AppButton>
            </div>
          </AppCard>

          {/* Danger zone */}
          <AppCard className="border-red-200 dark:border-red-700">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-2">Zone de danger</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              La suppression de votre compte est irréversible. Toutes vos données seront effacées.
            </p>
            <AppButton
              variant="danger"
              size="sm"
              onClick={() => toast.error('Contactez le support pour supprimer votre compte.')}
            >
              Supprimer mon compte
            </AppButton>
          </AppCard>
        </div>
      )}

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <div className="flex flex-col gap-6 max-w-xl">
          {/* Preset buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Presets :</span>
            {presets.map(({ key, label }) => (
              <AppButton key={key} variant="outline" size="sm" onClick={() => applyPreset(key)}>
                {label}
              </AppButton>
            ))}
          </div>

          <AppCard>
            <h2 className="font-semibold text-gray-900 dark:text-white mb-5">Canaux de notification</h2>
            <div className="flex flex-col gap-4">
              {notifItems.map(({ key, label, desc, pro }) => (
                <div key={key} className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
                      {pro && <StatusBadge status="pro" />}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={notifs[key]}
                    onClick={() => toggleNotif(key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                      notifs[key] ? 'bg-[#1E40AF]' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
                        notifs[key] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </AppCard>

          <div className="text-sm text-gray-500 dark:text-gray-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg px-4 py-3">
            Avec ces réglages, vous recevrez environ{' '}
            <strong className="text-blue-700 dark:text-blue-400">~{estimatedAlerts} alertes/semaine</strong>.
          </div>
        </div>
      )}

      {/* Integration */}
      {activeTab === 'integration' && (
        <div className="flex flex-col gap-6 max-w-xl">
          <AppCard>
            <h2 className="font-semibold text-gray-900 dark:text-white mb-5">API & Webhook</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Token API
                </label>
                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={apiToken}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-mono"
                  />
                  <button
                    onClick={copyToken}
                    className="p-2.5 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    aria-label="Copier le token"
                  >
                    {copied ? (
                      <CheckCircle size={16} className="text-green-500" />
                    ) : (
                      <Copy size={16} className="text-gray-500" />
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-1">Ne partagez jamais ce token publiquement.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Webhook URL
                </label>
                <input
                  readOnly
                  value={webhookUrl}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-mono"
                />
              </div>
            </div>
          </AppCard>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-[#1E40AF] dark:text-blue-400 font-medium hover:underline"
          >
            <ExternalLink size={14} />
            Voir la documentation API
          </a>
        </div>
      )}

      {/* Facturation */}
      {activeTab === 'facturation' && (
        <div className="flex flex-col gap-6 max-w-xl">
          <AppCard>
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-semibold text-gray-900 dark:text-white">Plan actuel</h2>
                  <StatusBadge status="pro" label="Pro" />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Prochaine facturation : <strong>15 avril 2026</strong> (348€)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg mb-4">
              <CreditCard size={20} className="text-gray-500 dark:text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Visa •••• 4242</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Expire 12/2027</p>
              </div>
            </div>
            <AppButton
              variant="outline"
              size="sm"
              onClick={() => toast.success('Redirection vers Stripe...')}
            >
              Gérer l&apos;abonnement Stripe
            </AppButton>
          </AppCard>

          {/* Invoices */}
          <AppCard className="p-0 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white">Historique des factures</h2>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  {['Date', 'Montant', 'Statut', ''].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {invoices.map((inv, i) => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-5 py-3 text-gray-700 dark:text-gray-300">{inv.date}</td>
                    <td className="px-5 py-3 font-semibold text-gray-900 dark:text-white">{inv.amount}</td>
                    <td className="px-5 py-3">
                      <span className="inline-flex items-center gap-1 text-xs bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 px-2 py-0.5 rounded-full font-medium">
                        <CheckCircle size={10} />
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <button
                        className="text-xs text-[#1E40AF] dark:text-blue-400 hover:underline font-medium"
                        onClick={() => toast.success(`Facture du ${inv.date} téléchargée`)}
                      >
                        PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </AppCard>
        </div>
      )}
    </Layout>
  )
}
