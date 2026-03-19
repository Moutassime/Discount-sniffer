'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Bell,
  Check,
  ChevronRight,
  Zap,
  Users,
  ShoppingBag,
  ArrowRight,
  Lock,
  Globe,
} from 'lucide-react'
import { toast } from 'sonner'
import AppButton from '@/components/AppButton'
import Confetti from '@/components/Confetti'

const STEPS = [
  { id: 1, label: 'Connecter Shopify', icon: ShoppingBag },
  { id: 2, label: 'Choisir les concurrents', icon: Users },
  { id: 3, label: 'Activer les alertes', icon: Zap },
]

const suggestedCompetitors = [
  { id: 1, name: 'Amazon.fr', category: 'Marketplace' },
  { id: 2, name: 'Zalando.fr', category: 'Mode' },
  { id: 3, name: 'Asos.fr', category: 'Mode' },
  { id: 4, name: 'LaRedoute.fr', category: 'Mode' },
  { id: 5, name: 'Cdiscount.fr', category: 'Marketplace' },
  { id: 6, name: 'Spartoo.fr', category: 'Mode' },
  { id: 7, name: 'Sarenza.com', category: 'Mode' },
  { id: 8, name: 'Veepee.fr', category: 'Ventes privées' },
]

const alertOptions = [
  {
    id: 'email',
    label: 'Email',
    desc: 'Résumé quotidien dans votre boite mail',
    icon: Globe,
    default: true,
  },
  {
    id: 'instant',
    label: 'Alerte instantanée',
    desc: 'Notification dès qu\'un code est détecté',
    icon: Zap,
    default: true,
  },
  {
    id: 'slack',
    label: 'Slack',
    desc: 'Messages dans votre canal #promo',
    icon: Bell,
    default: false,
  },
]

export default function Onboarding() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [shopifyUrl, setShopifyUrl] = useState('')
  const [shopifyConnecting, setShopifyConnecting] = useState(false)
  const [shopifyConnected, setShopifyConnected] = useState(false)
  const [selectedCompetitors, setSelectedCompetitors] = useState<number[]>([1, 2])
  const [enabledAlerts, setEnabledAlerts] = useState<string[]>(['email', 'instant'])
  const [finishing, setFinishing] = useState(false)
  const [confetti, setConfetti] = useState(false)

  const handleConnectShopify = () => {
    if (!shopifyUrl) {
      toast.error('Entrez votre URL Shopify.')
      return
    }
    setShopifyConnecting(true)
    setTimeout(() => {
      setShopifyConnecting(false)
      setShopifyConnected(true)
      toast.success('Boutique Shopify connectée avec succès !')
    }, 1400)
  }

  const toggleCompetitor = (id: number) => {
    setSelectedCompetitors((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    )
  }

  const toggleAlert = (id: string) => {
    setEnabledAlerts((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id],
    )
  }

  const handleFinish = () => {
    setFinishing(true)
    setConfetti(true)
    setTimeout(() => {
      toast.success('Configuration terminée ! Bienvenue sur votre dashboard.')
      router.push('/dashboard')
    }, 2000)
  }

  const canNext =
    (step === 1 && shopifyConnected) ||
    (step === 2 && selectedCompetitors.length > 0) ||
    step === 3

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex flex-col items-center justify-center px-4 py-12">
      <Confetti active={confetti} />

      {/* Logo */}
      <div className="flex items-center gap-2.5 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center shadow">
          <Bell size={20} className="text-white" />
        </div>
        <span className="text-xl font-bold text-gray-900 dark:text-white">Discount Code Sniffer</span>
      </div>

      {/* Progress steps */}
      <div className="flex items-center gap-0 mb-10 w-full max-w-lg">
        {STEPS.map((s, i) => {
          const done = step > s.id
          const active = step === s.id
          return (
            <React.Fragment key={s.id}>
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    done
                      ? 'bg-[#10B981] text-white shadow-sm'
                      : active
                      ? 'bg-[#1E40AF] text-white shadow-md ring-4 ring-blue-100 dark:ring-blue-900'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {done ? <Check size={16} /> : <s.icon size={15} />}
                </div>
                <span
                  className={`text-xs font-medium text-center leading-tight ${
                    active
                      ? 'text-[#1E40AF] dark:text-blue-400'
                      : done
                      ? 'text-[#10B981]'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-1 mb-5 transition-all duration-500 ${
                    step > s.id ? 'bg-[#10B981]' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              )}
            </React.Fragment>
          )
        })}
      </div>

      {/* Step card */}
      <div className="w-full max-w-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg overflow-hidden">
        {/* Step 1 — Connect Shopify */}
        {step === 1 && (
          <div className="p-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-5 shadow">
              <ShoppingBag size={26} className="text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              Connectez votre boutique Shopify
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Entrez l&apos;URL de votre boutique pour synchroniser votre catalogue et activer l&apos;application automatique des codes.
            </p>

            {shopifyConnected ? (
              <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl mb-6">
                <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center shrink-0">
                  <Check size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-green-800 dark:text-green-300 text-sm">
                    Boutique connectée
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400 font-mono">
                    {shopifyUrl || 'parisfashion.myshopify.com'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  URL de votre boutique
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={shopifyUrl}
                    onChange={(e) => setShopifyUrl(e.target.value)}
                    placeholder="parisfashion.myshopify.com"
                    className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <AppButton
                    variant="success"
                    size="md"
                    onClick={handleConnectShopify}
                    disabled={shopifyConnecting}
                  >
                    {shopifyConnecting ? 'Connexion...' : 'Connecter'}
                  </AppButton>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
                  <Lock size={11} />
                  Connexion sécurisée via OAuth Shopify
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-3 text-center mb-6">
              {[
                { val: '1 234', label: 'Produits synchros' },
                { val: '200k€', label: 'CA annuel' },
                { val: '< 2 min', label: 'Activation' },
              ].map(({ val, label }) => (
                <div key={label} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3">
                  <p className="text-base font-bold text-gray-900 dark:text-white">{val}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Choose competitors */}
        {step === 2 && (
          <div className="p-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-5 shadow">
              <Users size={26} className="text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              Choisissez vos concurrents
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Sélectionnez les sites à surveiller. Basé sur votre secteur Mode/Sneakers, voici nos suggestions.
            </p>
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-5">
              {selectedCompetitors.length} site{selectedCompetitors.length > 1 ? 's' : ''} sélectionné{selectedCompetitors.length > 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-2 gap-2 mb-2 max-h-72 overflow-y-auto pr-1">
              {suggestedCompetitors.map((c) => {
                const selected = selectedCompetitors.includes(c.id)
                return (
                  <button
                    key={c.id}
                    onClick={() => toggleCompetitor(c.id)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all duration-150 ${
                      selected
                        ? 'border-[#1E40AF] bg-blue-50 dark:bg-blue-900/20 dark:border-blue-600'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700/30'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        selected
                          ? 'border-[#1E40AF] bg-[#1E40AF]'
                          : 'border-gray-300 dark:border-gray-500'
                      }`}
                    >
                      {selected && <Check size={11} className="text-white" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {c.name}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{c.category}</p>
                    </div>
                  </button>
                )
              })}
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
              Vous pourrez en ajouter jusqu&apos;a 100 depuis la page Concurrents.
            </p>
          </div>
        )}

        {/* Step 3 — Activate alerts */}
        {step === 3 && (
          <div className="p-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-5 shadow">
              <Zap size={26} className="text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              Activez vos alertes
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Choisissez comment vous souhaitez être notifié lorsqu&apos;un code concurrent est détecté.
            </p>
            <div className="space-y-3 mb-8">
              {alertOptions.map((opt) => {
                const enabled = enabledAlerts.includes(opt.id)
                return (
                  <button
                    key={opt.id}
                    onClick={() => toggleAlert(opt.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-150 ${
                      enabled
                        ? 'border-[#1E40AF] bg-blue-50 dark:bg-blue-900/20 dark:border-blue-600'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <opt.icon
                        size={18}
                        className={enabled ? 'text-[#1E40AF] dark:text-blue-400' : 'text-gray-400'}
                      />
                      <div className="text-left">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {opt.label}
                        </p>
                        <p className="text-xs text-gray-400 dark:text-gray-500">{opt.desc}</p>
                      </div>
                    </div>
                    {/* Toggle switch */}
                    <div
                      className={`w-10 h-5 rounded-full transition-colors duration-200 relative shrink-0 ${
                        enabled ? 'bg-[#1E40AF]' : 'bg-gray-200 dark:bg-gray-600'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${
                          enabled ? 'left-5' : 'left-0.5'
                        }`}
                      />
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl text-sm text-green-700 dark:text-green-300">
              Avec ces réglages, vous recevrez environ{' '}
              <span className="font-bold">5 alertes par semaine</span>.
            </div>
          </div>
        )}

        {/* Footer nav */}
        <div className="px-8 pb-8 flex items-center justify-between">
          {step > 1 ? (
            <AppButton variant="ghost" size="md" onClick={() => setStep((s) => s - 1)}>
              Retour
            </AppButton>
          ) : (
            <AppButton variant="ghost" size="md" onClick={() => router.push('/dashboard')}>
              Passer
            </AppButton>
          )}

          {step < 3 ? (
            <AppButton
              variant="primary"
              size="md"
              disabled={!canNext}
              onClick={() => setStep((s) => s + 1)}
            >
              Continuer
              <ChevronRight size={16} />
            </AppButton>
          ) : (
            <AppButton
              variant="success"
              size="md"
              disabled={finishing}
              onClick={handleFinish}
            >
              {finishing ? 'Lancement...' : 'Terminer la configuration'}
              <ArrowRight size={16} />
            </AppButton>
          )}
        </div>
      </div>

      <p className="mt-6 text-xs text-gray-400 dark:text-gray-500">
        Etape {step} sur {STEPS.length}
      </p>
    </div>
  )
}
