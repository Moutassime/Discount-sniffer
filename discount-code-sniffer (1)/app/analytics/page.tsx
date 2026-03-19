'use client'

import React, { useState } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { Download, TrendingUp, Euro, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'
import Layout from '@/components/Layout'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'

const weeklyData = [
  { name: 'S1', value: 800 },
  { name: 'S2', value: 1200 },
  { name: 'S3', value: 1600 },
  { name: 'S4', value: 2100 },
  { name: 'S5', value: 1900 },
  { name: 'S6', value: 2450 },
  { name: 'S7', value: 2800 },
  { name: 'S8', value: 3100 },
  { name: 'S9', value: 2700 },
  { name: 'S10', value: 3400 },
  { name: 'S11', value: 3200 },
  { name: 'S12', value: 3800 },
]

const topSitesData = [
  { name: 'Zalando', value: 4200 },
  { name: 'Amazon', value: 3800 },
  { name: 'LaRedoute', value: 3100 },
  { name: 'Cdiscount', value: 2200 },
  { name: 'Asos', value: 1800 },
]

const categoryData = [
  { name: 'Mode', value: 42, color: '#1E40AF' },
  { name: 'Marketplace', value: 28, color: '#10B981' },
  { name: 'Électronique', value: 15, color: '#F59E0B' },
  { name: 'Beauté', value: 9, color: '#8B5CF6' },
  { name: 'Sport', value: 6, color: '#EF4444' },
]

const appliedCodes = [
  { code: 'FLASH20', site: 'Zalando.fr', discount: '20%', ca: '+750€', date: '15/03/2026', status: 'Appliqué' },
  { code: 'WEEKEND25', site: 'LaRedoute.fr', discount: '25%', ca: '+900€', date: '14/03/2026', status: 'Appliqué' },
  { code: 'CONCURENT15', site: 'Amazon.fr', discount: '15%', ca: '+500€', date: '13/03/2026', status: 'Appliqué' },
  { code: 'PROMO10', site: 'Cdiscount.fr', discount: '10%', ca: '+300€', date: '12/03/2026', status: 'En cours' },
  { code: 'MODE30', site: 'Asos.fr', discount: '30%', ca: '+1 100€', date: '11/03/2026', status: 'Appliqué' },
  { code: 'SPRING15', site: 'Zalando.fr', discount: '15%', ca: '+620€', date: '10/03/2026', status: 'Appliqué' },
  { code: 'FLASH25', site: 'Amazon.fr', discount: '25%', ca: '+880€', date: '09/03/2026', status: 'Appliqué' },
  { code: 'VIP20', site: 'LaRedoute.fr', discount: '20%', ca: '+750€', date: '08/03/2026', status: 'Appliqué' },
  { code: 'PROMO15', site: 'Cdiscount.fr', discount: '15%', ca: '+420€', date: '07/03/2026', status: 'Expiré' },
  { code: 'SUMMER10', site: 'Asos.fr', discount: '10%', ca: '+340€', date: '06/03/2026', status: 'Expiré' },
]

const kpis = [
  {
    label: 'CA total récupéré',
    value: '18 450€',
    sub: 'Depuis l\'activation',
    icon: Euro,
    color: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-50 dark:bg-green-900/20',
  },
  {
    label: 'ROI',
    value: '1 840%',
    sub: '+20% vs PME moyenne',
    icon: TrendingUp,
    color: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    badge: '+20% vs PME moyenne',
  },
  {
    label: 'Codes appliqués',
    value: '47',
    sub: 'En 30 jours',
    icon: CheckCircle,
    color: 'text-purple-600 dark:text-purple-400',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
  },
]

const periods = ['7 jours', '30 jours', '90 jours', '1 an']

export default function Analytics() {
  const [tab, setTab] = useState<'quick' | 'advanced'>('quick')
  const [period, setPeriod] = useState('30 jours')

  const handleExport = (type: string) => {
    toast.success(`Export ${type} en cours...`, { description: 'Le fichier sera disponible dans quelques secondes.' })
  }

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Analysez votre ROI et l&apos;impact des codes promo concurrents
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {periods.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1 mb-8 w-fit">
        {(['quick', 'advanced'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`py-2 px-5 rounded-md text-sm font-medium transition-all duration-200 ${
              tab === t
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            {t === 'quick' ? 'Vue rapide' : 'Avancé'}
          </button>
        ))}
      </div>

      {tab === 'quick' ? (
        <>
          {/* KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {kpis.map(({ label, value, sub, icon: Icon, color, bg }) => (
              <AppCard key={label} className="p-5">
                <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
                  <Icon size={20} className={color} />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">{label}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</p>
              </AppCard>
            ))}
          </div>

          {/* Line chart */}
          <AppCard className="mb-6">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-1">CA récupéré par semaine</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">Évolution sur 12 semaines</p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} width={55} tickFormatter={(v) => `${v}€`} />
                  <Tooltip
                    formatter={(val: number) => [`${val}€`, 'CA récupéré']}
                    contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#1E40AF"
                    strokeWidth={2.5}
                    dot={{ fill: '#1E40AF', strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </AppCard>

          {/* Bar chart top sites */}
          <AppCard>
            <h2 className="font-semibold text-gray-900 dark:text-white mb-1">Top 5 sites sources de codes</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">CA total récupéré par site</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topSitesData} barSize={32} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}€`} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} width={70} />
                  <Tooltip
                    formatter={(val: number) => [`${val}€`, 'CA récupéré']}
                    contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12 }}
                  />
                  <Bar dataKey="value" fill="#10B981" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </AppCard>
        </>
      ) : (
        <>
          {/* Advanced tab */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Pie chart */}
            <AppCard>
              <h2 className="font-semibold text-gray-900 dark:text-white mb-1">Répartition par catégorie</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Distribution des codes détectés</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {categoryData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val: number) => [`${val}%`, 'Part']} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                    <Legend iconType="circle" iconSize={10} formatter={(val) => <span className="text-xs text-gray-600 dark:text-gray-300">{val}</span>} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </AppCard>

            {/* Timeline mensuelle */}
            <AppCard>
              <h2 className="font-semibold text-gray-900 dark:text-white mb-1">Activité mensuelle</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Codes détectés et appliqués</p>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: 'Jan', détectés: 12, appliqués: 8 },
                      { name: 'Fév', détectés: 18, appliqués: 14 },
                      { name: 'Mar', détectés: 24, appliqués: 19 },
                    ]}
                    barSize={18}
                    barGap={4}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} axisLine={false} tickLine={false} width={30} />
                    <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                    <Legend iconType="circle" iconSize={10} />
                    <Bar dataKey="détectés" fill="#1E40AF" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="appliqués" fill="#10B981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </AppCard>
          </div>

          {/* Table codes appliqués */}
          <AppCard className="p-0 overflow-hidden mb-6">
            <div className="px-5 py-4 border-b border-gray-200 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white">Codes appliqués (détail)</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    {['Code', 'Site', 'Réduction', 'CA estimé', 'Date', 'Statut'].map((h) => (
                      <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {appliedCodes.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="px-5 py-3 font-mono font-bold text-[#1E40AF] dark:text-blue-400">{row.code}</td>
                      <td className="px-5 py-3 text-gray-700 dark:text-gray-300">{row.site}</td>
                      <td className="px-5 py-3 font-semibold text-green-600 dark:text-green-400">{row.discount}</td>
                      <td className="px-5 py-3 font-semibold text-gray-900 dark:text-white">{row.ca}</td>
                      <td className="px-5 py-3 text-gray-500 dark:text-gray-400">{row.date}</td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          row.status === 'Appliqué' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                          : row.status === 'En cours' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AppCard>
        </>
      )}

      {/* Export section */}
      <AppCard className="bg-gray-50 dark:bg-gray-700/30 border-dashed">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Exporter vos données</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Envoi automatique à <span className="font-medium">compta@parisfashion.com</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {['CSV', 'PDF', 'Email compta'].map((type) => (
              <AppButton key={type} variant="outline" size="sm" onClick={() => handleExport(type)}>
                <Download size={14} />
                {type}
              </AppButton>
            ))}
            <AppButton variant="primary" size="sm" onClick={() => handleExport('rapport complet')}>
              <Download size={14} />
              Rapport complet
            </AppButton>
          </div>
        </div>
      </AppCard>
    </Layout>
  )
}
