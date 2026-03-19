'use client'

import React, { useState, useMemo } from 'react'
import {
  Search,
  Download,
  Filter,
  Copy,
  Check,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  ArrowUpDown,
  Euro,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { toast } from 'sonner'
import Layout from '@/components/Layout'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'

type Status = 'applied' | 'active' | 'expired'
type SortField = 'date' | 'savings' | 'discount' | 'site'

interface CodeEntry {
  id: number
  code: string
  site: string
  category: string
  discount: number
  savings: number
  date: string
  validUntil: string
  status: Status
  applied: boolean
}

const allCodes: CodeEntry[] = [
  { id: 1, code: 'FLASH20', site: 'Zalando.fr', category: 'Mode', discount: 20, savings: 750, date: '15/03/2026', validUntil: '24h', status: 'applied', applied: true },
  { id: 2, code: 'WEEKEND25', site: 'LaRedoute.fr', category: 'Mode', discount: 25, savings: 900, date: '14/03/2026', validUntil: '36h', status: 'applied', applied: true },
  { id: 3, code: 'CONCURENT15', site: 'Amazon.fr', category: 'Marketplace', discount: 15, savings: 500, date: '13/03/2026', validUntil: '48h', status: 'applied', applied: true },
  { id: 4, code: 'PROMO10', site: 'Cdiscount.fr', category: 'Marketplace', discount: 10, savings: 300, date: '12/03/2026', validUntil: '72h', status: 'active', applied: false },
  { id: 5, code: 'MODE30', site: 'Asos.fr', category: 'Mode', discount: 30, savings: 1100, date: '11/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
  { id: 6, code: 'SPRING15', site: 'Zalando.fr', category: 'Mode', discount: 15, savings: 620, date: '10/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
  { id: 7, code: 'FLASH25', site: 'Amazon.fr', category: 'Marketplace', discount: 25, savings: 880, date: '09/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
  { id: 8, code: 'VIP20', site: 'LaRedoute.fr', category: 'Mode', discount: 20, savings: 750, date: '08/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
  { id: 9, code: 'PROMO15', site: 'Cdiscount.fr', category: 'Marketplace', discount: 15, savings: 420, date: '07/03/2026', validUntil: 'Expiré', status: 'expired', applied: false },
  { id: 10, code: 'SUMMER10', site: 'Asos.fr', category: 'Mode', discount: 10, savings: 340, date: '06/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
  { id: 11, code: 'BIG15', site: 'Spartoo.fr', category: 'Mode', discount: 15, savings: 480, date: '05/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
  { id: 12, code: 'DEAL20', site: 'Amazon.fr', category: 'Marketplace', discount: 20, savings: 660, date: '04/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
  { id: 13, code: 'PRIV30', site: 'Veepee.fr', category: 'Ventes privées', discount: 30, savings: 950, date: '03/03/2026', validUntil: 'Expiré', status: 'expired', applied: false },
  { id: 14, code: 'WEEK15', site: 'Zalando.fr', category: 'Mode', discount: 15, savings: 540, date: '02/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
  { id: 15, code: 'FLASH35', site: 'Asos.fr', category: 'Mode', discount: 35, savings: 1200, date: '01/03/2026', validUntil: 'Expiré', status: 'expired', applied: true },
]

const PAGE_SIZE = 8

const statusConfig: Record<Status, { label: string; className: string; icon: React.ReactNode }> = {
  applied: {
    label: 'Appliqué',
    className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    icon: <CheckCircle size={11} />,
  },
  active: {
    label: 'Actif',
    className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    icon: <Clock size={11} />,
  },
  expired: {
    label: 'Expiré',
    className: 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400',
    icon: <XCircle size={11} />,
  },
}

export default function Codes() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<Status | 'all'>('all')
  const [categoryFilter, setCategoryFilter] = useState('Toutes')
  const [sortField, setSortField] = useState<SortField>('date')
  const [sortAsc, setSortAsc] = useState(false)
  const [page, setPage] = useState(1)
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const categories = ['Toutes', ...Array.from(new Set(allCodes.map((c) => c.category)))]

  const totalApplied = allCodes.filter((c) => c.applied).length
  const totalCA = allCodes.filter((c) => c.applied).reduce((s, c) => s + c.savings, 0)
  const totalActive = allCodes.filter((c) => c.status === 'active').length

  const filtered = useMemo(() => {
    let data = [...allCodes]
    if (search) {
      const q = search.toLowerCase()
      data = data.filter(
        (c) =>
          c.code.toLowerCase().includes(q) ||
          c.site.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q),
      )
    }
    if (statusFilter !== 'all') data = data.filter((c) => c.status === statusFilter)
    if (categoryFilter !== 'Toutes') data = data.filter((c) => c.category === categoryFilter)
    data.sort((a, b) => {
      let va: string | number, vb: string | number
      if (sortField === 'date') { va = a.date; vb = b.date }
      else if (sortField === 'savings') { va = a.savings; vb = b.savings }
      else if (sortField === 'discount') { va = a.discount; vb = b.discount }
      else { va = a.site; vb = b.site }
      if (va < vb) return sortAsc ? -1 : 1
      if (va > vb) return sortAsc ? 1 : -1
      return 0
    })
    return data
  }, [search, statusFilter, categoryFilter, sortField, sortAsc])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortAsc((a) => !a)
    else { setSortField(field); setSortAsc(false) }
    setPage(1)
  }

  const handleCopy = (id: number, code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedId(id)
    toast.success(`Code ${code} copié !`)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleExport = (type: string) => {
    toast.success(`Export ${type} en cours...`)
  }

  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Historique des codes</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Tous les codes détectés et leur impact sur votre CA
          </p>
        </div>
        <div className="flex gap-2">
          {(['CSV', 'PDF'] as const).map((t) => (
            <AppButton key={t} variant="outline" size="sm" onClick={() => handleExport(t)}>
              <Download size={14} />
              {t}
            </AppButton>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          {
            label: 'CA total récupéré',
            value: `${totalCA.toLocaleString('fr-FR')}€`,
            sub: `via ${totalApplied} codes appliqués`,
            icon: Euro,
            color: 'text-green-600 dark:text-green-400',
            bg: 'bg-green-50 dark:bg-green-900/20',
          },
          {
            label: 'Codes appliqués',
            value: String(totalApplied),
            sub: `sur ${allCodes.length} détectés`,
            icon: CheckCircle,
            color: 'text-blue-600 dark:text-blue-400',
            bg: 'bg-blue-50 dark:bg-blue-900/20',
          },
          {
            label: 'Codes actifs',
            value: String(totalActive),
            sub: 'En attente d\'application',
            icon: TrendingUp,
            color: 'text-amber-600 dark:text-amber-400',
            bg: 'bg-amber-50 dark:bg-amber-900/20',
          },
        ].map(({ label, value, sub, icon: Icon, color, bg }) => (
          <AppCard key={label} className="p-5 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
              <Icon size={20} className={color} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500">{sub}</p>
            </div>
          </AppCard>
        ))}
      </div>

      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            placeholder="Rechercher un code, un site..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={16} className="text-gray-400 shrink-0" />
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value as Status | 'all'); setPage(1) }}
            className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous les statuts</option>
            <option value="applied">Appliqué</option>
            <option value="active">Actif</option>
            <option value="expired">Expiré</option>
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => { setCategoryFilter(e.target.value); setPage(1) }}
            className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <AppCard className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700">
              <tr>
                {([
                  { label: 'Code', field: null },
                  { label: 'Site', field: 'site' as SortField },
                  { label: 'Catégorie', field: null },
                  { label: 'Réduction', field: 'discount' as SortField },
                  { label: 'CA estimé', field: 'savings' as SortField },
                  { label: 'Date', field: 'date' as SortField },
                  { label: 'Statut', field: null },
                  { label: '', field: null },
                ] as { label: string; field: SortField | null }[]).map(({ label, field }) => (
                  <th
                    key={label}
                    onClick={() => field && handleSort(field)}
                    className={`px-5 py-3.5 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide whitespace-nowrap ${field ? 'cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 select-none' : ''}`}
                  >
                    <span className="flex items-center gap-1">
                      {label}
                      {field && <ArrowUpDown size={11} className={sortField === field ? 'text-[#1E40AF] dark:text-blue-400' : ''} />}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {paged.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-gray-400 dark:text-gray-500">
                    Aucun code trouvé pour cette recherche.
                  </td>
                </tr>
              ) : (
                paged.map((row) => {
                  const st = statusConfig[row.status]
                  return (
                    <tr key={row.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                      <td className="px-5 py-4">
                        <span className="font-mono font-bold text-[#1E40AF] dark:text-blue-400 text-sm">
                          {row.code}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{row.site}</td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                          {row.category}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-semibold text-green-600 dark:text-green-400">
                        -{row.discount}%
                      </td>
                      <td className="px-5 py-4 font-semibold text-gray-900 dark:text-white">
                        +{row.savings}€
                      </td>
                      <td className="px-5 py-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">{row.date}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${st.className}`}>
                          {st.icon}
                          {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => handleCopy(row.id, row.code)}
                          className="p-1.5 rounded-md text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                          title="Copier le code"
                        >
                          {copiedId === row.id ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {filtered.length} résultat{filtered.length > 1 ? 's' : ''} — page {page} sur {totalPages}
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-md text-sm font-medium transition-all ${
                    p === page
                      ? 'bg-[#1E40AF] text-white'
                      : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </AppCard>
    </Layout>
  )
}
