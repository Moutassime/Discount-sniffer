'use client'

import React, { useState } from 'react'
import {
  Download,
  TrendingUp,
  TrendingDown,
  Euro,
  CheckCircle,
  AlertCircle,
  Globe,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Mail,
  Printer,
  ShieldCheck,
} from 'lucide-react'
import {
  AreaChart,
  Area,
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

const weeks = [
  { label: 'Semaine 11 — 10 au 16 mars 2026', shortLabel: 'S11' },
  { label: 'Semaine 10 — 3 au 9 mars 2026', shortLabel: 'S10' },
  { label: 'Semaine 9 — 24 fév. au 2 mars 2026', shortLabel: 'S9' },
]

const reportsData = [
  {
    week: 0,
    ca: 3500,
    caPrev: 2800,
    codesFound: 12,
    codesApplied: 9,
    sitesScan: 127,
    roi: 2140,
    topCode: { code: 'FLASH20', site: 'Zalando.fr', savings: 750 },
    missed: 1200,
    dailyData: [
      { day: 'Lun', ca: 420, codes: 1 },
      { day: 'Mar', ca: 580, codes: 2 },
      { day: 'Mer', ca: 510, codes: 1 },
      { day: 'Jeu', ca: 720, codes: 3 },
      { day: 'Ven', ca: 650, codes: 2 },
      { day: 'Sam', ca: 390, codes: 1 },
      { day: 'Dim', ca: 230, codes: 1 },
    ],
    detectedCodes: [
      { code: 'FLASH20', site: 'Zalando.fr', discount: 20, savings: 750, applied: true },
      { code: 'WEEKEND25', site: 'LaRedoute.fr', discount: 25, savings: 900, applied: true },
      { code: 'CONCURENT15', site: 'Amazon.fr', discount: 15, savings: 500, applied: true },
      { code: 'PROMO10', site: 'Cdiscount.fr', discount: 10, savings: 300, applied: false },
      { code: 'MODE30', site: 'Asos.fr', discount: 30, savings: 1100, applied: true },
    ],
  },
  {
    week: 1,
    ca: 2800,
    caPrev: 2200,
    codesFound: 9,
    codesApplied: 7,
    sitesScan: 127,
    roi: 1820,
    topCode: { code: 'SPRING15', site: 'Zalando.fr', savings: 620 },
    missed: 880,
    dailyData: [
      { day: 'Lun', ca: 310, codes: 1 },
      { day: 'Mar', ca: 490, codes: 2 },
      { day: 'Mer', ca: 420, codes: 1 },
      { day: 'Jeu', ca: 610, codes: 2 },
      { day: 'Ven', ca: 540, codes: 1 },
      { day: 'Sam', ca: 280, codes: 1 },
      { day: 'Dim', ca: 150, codes: 0 },
    ],
    detectedCodes: [
      { code: 'SPRING15', site: 'Zalando.fr', discount: 15, savings: 620, applied: true },
      { code: 'FLASH25', site: 'Amazon.fr', discount: 25, savings: 880, applied: true },
      { code: 'VIP20', site: 'LaRedoute.fr', discount: 20, savings: 750, applied: true },
      { code: 'PROMO15', site: 'Cdiscount.fr', discount: 15, savings: 420, applied: false },
      { code: 'SUMMER10', site: 'Asos.fr', discount: 10, savings: 340, applied: true },
    ],
  },
  {
    week: 2,
    ca: 2200,
    caPrev: 1800,
    codesFound: 7,
    codesApplied: 5,
    sitesScan: 127,
    roi: 1460,
    topCode: { code: 'BIG15', site: 'Spartoo.fr', savings: 480 },
    missed: 620,
    dailyData: [
      { day: 'Lun', ca: 250, codes: 1 },
      { day: 'Mar', ca: 380, codes: 1 },
      { day: 'Mer', ca: 340, codes: 1 },
      { day: 'Jeu', ca: 500, codes: 2 },
      { day: 'Ven', ca: 420, codes: 1 },
      { day: 'Sam', ca: 210, codes: 1 },
      { day: 'Dim', ca: 100, codes: 0 },
    ],
    detectedCodes: [
      { code: 'BIG15', site: 'Spartoo.fr', discount: 15, savings: 480, applied: true },
      { code: 'DEAL20', site: 'Amazon.fr', discount: 20, savings: 660, applied: true },
      { code: 'PRIV30', site: 'Veepee.fr', discount: 30, savings: 950, applied: false },
      { code: 'WEEK15', site: 'Zalando.fr', discount: 15, savings: 540, applied: true },
    ],
  },
]

export default function Rapport() {
  const [weekIndex, setWeekIndex] = useState(0)

  const report = reportsData[weekIndex]
  const pct = Math.round(((report.ca - report.caPrev) / report.caPrev) * 100)
  const isUp = pct >= 0

  const handleExport = (type: string) => {
    toast.success(`Export ${type} généré !`, {
      description: 'Le fichier est prêt au téléchargement.',
    })
  }

  const handleSendEmail = () => {
    toast.success('Rapport envoyé par email !', {
      description: 'Destinataire : compta@parisfashion.com',
    })
  }

  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Rapport hebdomadaire</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Synthèse automatique de votre activité par semaine
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <AppButton variant="outline" size="sm" onClick={handleSendEmail}>
            <Mail size={14} />
            Envoyer par email
          </AppButton>
          <AppButton variant="outline" size="sm" onClick={() => handleExport('PDF')}>
            <Printer size={14} />
            Imprimer
          </AppButton>
          <AppButton variant="primary" size="sm" onClick={() => handleExport('PDF')}>
            <Download size={14} />
            Télécharger PDF
          </AppButton>
        </div>
      </div>

      {/* Week selector */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => setWeekIndex((i) => Math.min(weeks.length - 1, i + 1))}
          disabled={weekIndex === weeks.length - 1}
          className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="flex-1 text-center">
          <p className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
            {weeks[weekIndex].label}
          </p>
        </div>
        <button
          onClick={() => setWeekIndex((i) => Math.max(0, i - 1))}
          disabled={weekIndex === 0}
          className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: 'CA récupéré',
            value: `${report.ca.toLocaleString('fr-FR')}€`,
            sub: `${isUp ? '+' : ''}${pct}% vs semaine préc.`,
            icon: Euro,
            trend: isUp,
            color: 'text-green-600 dark:text-green-400',
            bg: 'bg-green-50 dark:bg-green-900/20',
          },
          {
            label: 'Codes détectés',
            value: String(report.codesFound),
            sub: `${report.codesApplied} appliqués`,
            icon: BarChart3,
            trend: true,
            color: 'text-blue-600 dark:text-blue-400',
            bg: 'bg-blue-50 dark:bg-blue-900/20',
          },
          {
            label: 'Sites scannés',
            value: String(report.sitesScan),
            sub: '100% couverture',
            icon: Globe,
            trend: true,
            color: 'text-purple-600 dark:text-purple-400',
            bg: 'bg-purple-50 dark:bg-purple-900/20',
          },
          {
            label: 'ROI estimé',
            value: `${report.roi}%`,
            sub: 'vs investissement',
            icon: TrendingUp,
            trend: true,
            color: 'text-amber-600 dark:text-amber-400',
            bg: 'bg-amber-50 dark:bg-amber-900/20',
          },
        ].map(({ label, value, sub, icon: Icon, trend, color, bg }) => (
          <AppCard key={label} className="p-4">
            <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
            <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${trend ? 'text-green-600 dark:text-green-400' : 'text-red-500'}`}>
              {trend ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {sub}
            </div>
          </AppCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Daily CA chart */}
        <AppCard className="lg:col-span-2">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-1">CA récupéré par jour</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Euros récupérés chaque jour de la semaine</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={report.dailyData}>
                <defs>
                  <linearGradient id="caGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1E40AF" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1E40AF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} width={45} tickFormatter={(v) => `${v}€`} />
                <Tooltip formatter={(val: number) => [`${val}€`, 'CA']} contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #e5e7eb' }} />
                <Area type="monotone" dataKey="ca" stroke="#1E40AF" strokeWidth={2} fill="url(#caGrad)" dot={{ fill: '#1E40AF', r: 4, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AppCard>

        {/* Codes per day */}
        <AppCard>
          <h2 className="font-semibold text-gray-900 dark:text-white mb-1">Codes / jour</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Nombre de codes détectés</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={report.dailyData} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} width={20} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12, border: '1px solid #e5e7eb' }} />
                <Bar dataKey="codes" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AppCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Top code of the week */}
        <div className="border-2 border-green-400 dark:border-green-600 rounded-xl p-5 bg-gradient-to-br from-green-50 to-white dark:from-green-900/20 dark:to-gray-800">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck size={18} className="text-green-600 dark:text-green-400" />
            <span className="text-sm font-bold text-green-700 dark:text-green-400 uppercase tracking-wide">
              Meilleur code de la semaine
            </span>
          </div>
          <p className="font-mono text-3xl font-bold text-[#1E40AF] dark:text-blue-400 mb-1">
            {report.topCode.code}
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
            Détecté sur <span className="font-semibold text-gray-900 dark:text-white">{report.topCode.site}</span>
          </p>
          <div className="flex items-center gap-2 text-2xl font-bold text-green-600 dark:text-green-400">
            <Euro size={22} />
            +{report.topCode.savings}€ générés
          </div>
        </div>

        {/* Opportunity missed */}
        <div className="border border-red-200 dark:border-red-800 rounded-xl p-5 bg-red-50 dark:bg-red-900/10">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle size={18} className="text-red-500" />
            <span className="text-sm font-bold text-red-600 dark:text-red-400 uppercase tracking-wide">
              CA manqué cette semaine
            </span>
          </div>
          <p className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
            -{report.missed.toLocaleString('fr-FR')}€
          </p>
          <p className="text-sm text-red-500 dark:text-red-400 leading-relaxed mb-4">
            Des codes détectés n&apos;ont pas été appliqués à temps. Activez l&apos;application automatique pour ne plus rien manquer.
          </p>
          <AppButton variant="danger" size="sm">
            Activer l&apos;application auto
          </AppButton>
        </div>
      </div>

      {/* Detected codes table */}
      <AppCard className="p-0 overflow-hidden mb-6">
        <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900 dark:text-white">
            Codes détectés cette semaine ({report.detectedCodes.length})
          </h2>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {report.codesApplied} / {report.codesFound} appliqués
          </span>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              {['Code', 'Site', 'Réduction', 'CA estimé', 'Appliqué'].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {report.detectedCodes.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                <td className="px-5 py-3.5 font-mono font-bold text-[#1E40AF] dark:text-blue-400">{row.code}</td>
                <td className="px-5 py-3.5 text-gray-700 dark:text-gray-300">{row.site}</td>
                <td className="px-5 py-3.5 font-semibold text-green-600 dark:text-green-400">-{row.discount}%</td>
                <td className="px-5 py-3.5 font-semibold text-gray-900 dark:text-white">+{row.savings}€</td>
                <td className="px-5 py-3.5">
                  {row.applied ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 dark:text-green-400">
                      <CheckCircle size={13} /> Oui
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-red-500">
                      <AlertCircle size={13} /> Non
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </AppCard>

      {/* Auto-send footer */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 bg-gray-50 dark:bg-gray-700/30 border border-dashed border-gray-300 dark:border-gray-600 rounded-xl">
        <div className="flex items-center gap-3">
          <Mail size={18} className="text-gray-400 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Envoi automatique chaque lundi
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Destinataire : compta@parisfashion.com
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <AppButton variant="outline" size="sm" onClick={handleSendEmail}>
            Envoyer maintenant
          </AppButton>
          <AppButton variant="primary" size="sm" onClick={() => handleExport('PDF')}>
            <Download size={14} />
            Télécharger PDF
          </AppButton>
        </div>
      </div>
    </Layout>
  )
}
