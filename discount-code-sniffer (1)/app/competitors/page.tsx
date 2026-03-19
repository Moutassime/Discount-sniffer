'use client'

import React, { useState, useMemo } from 'react'
import { Search, Tag, ShoppingBag, Check, Plus, Sparkles, X, Zap } from 'lucide-react'
import { toast } from 'sonner'
import Layout from '@/components/Layout'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'

interface Site {
  id: number
  name: string
  category: string
  enabled: boolean
  recommended: boolean
}

const initialSites: Site[] = [
  { id: 1, name: 'Amazon.fr', category: 'Marketplace', enabled: true, recommended: false },
  { id: 2, name: 'Zalando.fr', category: 'Mode', enabled: true, recommended: true },
  { id: 3, name: 'Cdiscount.fr', category: 'Marketplace', enabled: true, recommended: false },
  { id: 4, name: 'LaRedoute.fr', category: 'Mode', enabled: true, recommended: true },
  { id: 5, name: 'Fnac.fr', category: 'Électronique', enabled: false, recommended: false },
  { id: 6, name: 'Darty.fr', category: 'Électronique', enabled: false, recommended: false },
  { id: 7, name: 'Boulanger.fr', category: 'Électronique', enabled: false, recommended: false },
  { id: 8, name: 'Rue du Commerce', category: 'Marketplace', enabled: false, recommended: false },
  { id: 9, name: 'Spartoo.fr', category: 'Mode', enabled: false, recommended: true },
  { id: 10, name: 'Asos.fr', category: 'Mode', enabled: false, recommended: true },
  { id: 11, name: 'Showroomprive.com', category: 'Ventes privées', enabled: false, recommended: false },
  { id: 12, name: 'Veepee.fr', category: 'Ventes privées', enabled: false, recommended: false },
  { id: 13, name: 'ManoMano.fr', category: 'Bricolage', enabled: false, recommended: false },
  { id: 14, name: 'Leroy Merlin', category: 'Bricolage', enabled: false, recommended: false },
  { id: 15, name: 'Castorama.fr', category: 'Bricolage', enabled: false, recommended: false },
  { id: 16, name: 'Sarenza.com', category: 'Mode', enabled: false, recommended: true },
  { id: 17, name: 'Nocibé.fr', category: 'Beauté', enabled: false, recommended: false },
  { id: 18, name: 'Sephora.fr', category: 'Beauté', enabled: false, recommended: false },
  { id: 19, name: 'Marionnaud.fr', category: 'Beauté', enabled: false, recommended: false },
  { id: 20, name: 'Décathlon.fr', category: 'Sport', enabled: false, recommended: false },
]

const categories = ['Tous', 'Mode', 'Marketplace', 'Électronique', 'Ventes privées', 'Bricolage', 'Beauté', 'Sport']

export default function Competitors() {
  const [sites, setSites] = useState<Site[]>(initialSites)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('Tous')
  const [selected, setSelected] = useState<number[]>([])

  const filtered = useMemo(() => {
    return sites.filter((s) => {
      const matchSearch = s.name.toLowerCase().includes(search.toLowerCase())
      const matchCat = activeCategory === 'Tous' || s.category === activeCategory
      return matchSearch && matchCat
    })
  }, [sites, search, activeCategory])

  const activeCount = sites.filter((s) => s.enabled).length
  const categoryCount = [...new Set(sites.filter((s) => s.enabled).map((s) => s.category))].length

  const toggleSite = (id: number) => {
    setSites((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    )
    const site = sites.find((s) => s.id === id)
    if (site) {
      if (!site.enabled) toast.success(`${site.name} ajouté au scan`)
      else toast(`${site.name} retiré du scan`)
    }
  }

  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const selectAll = () => {
    const ids = filtered.map((s) => s.id)
    setSelected(ids)
  }

  const addSelected = () => {
    setSites((prev) =>
      prev.map((s) => (selected.includes(s.id) ? { ...s, enabled: true } : s))
    )
    toast.success(`${selected.length} sites ajoutés au scan`)
    setSelected([])
  }

  return (
    <Layout>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Concurrents surveillés</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Ajoutez jusqu&apos;à 100 sites à scanner en temps réel
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <AppCard className="p-4">
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{activeCount}<span className="text-gray-400 text-lg">/100</span></p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Sites actifs</p>
        </AppCard>
        <AppCard className="p-4">
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{categoryCount}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Catégories couvertes</p>
        </AppCard>
        <AppCard className="p-4 border-green-300 dark:border-green-600 bg-green-50 dark:bg-green-900/20">
          <div className="flex items-center gap-2 mb-1">
            <Zap size={16} className="text-green-600 dark:text-green-400" />
            <p className="text-sm font-semibold text-green-700 dark:text-green-400">Scan live</p>
          </div>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">47 sites scannés</p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-1">2 alertes déjà trouvées !</p>
        </AppCard>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher Amazon, Cdiscount, Zalando..."
          className="w-full pl-11 pr-4 py-3 text-base rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-[#1E40AF] text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* AI Recommendation */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-200 dark:border-purple-700 rounded-xl p-4 mb-6">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center shrink-0">
            <Sparkles size={18} className="text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">
              Top pour tes sneakers
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
              Basé sur ton catalogue ParisFashion, on recommande :{' '}
              <span className="font-medium text-purple-700 dark:text-purple-300">
                Zalando, Asos, Spartoo
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Bulk selection bar */}
      {selected.length > 0 && (
        <div className="bg-[#1E40AF] text-white rounded-xl p-4 mb-4 flex items-center justify-between gap-4">
          <span className="font-medium text-sm">{selected.length} sites sélectionnés</span>
          <div className="flex items-center gap-2">
            <AppButton variant="secondary" size="sm" onClick={addSelected}>
              <Check size={14} />
              Ajouter {selected.length} sélectionnés
            </AppButton>
            <button onClick={() => setSelected([])} className="text-blue-200 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Sites list */}
      <AppCard className="p-0 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            Sites disponibles ({filtered.length})
          </p>
          <button
            onClick={selectAll}
            className="text-sm text-[#1E40AF] dark:text-blue-400 font-medium hover:underline"
          >
            Tout sélectionner
          </button>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {filtered.map((site, i) => (
            <div
              key={site.id}
              className={`flex items-center gap-4 px-5 py-3.5 transition-all duration-200 ${
                site.enabled
                  ? 'border-l-2 border-l-green-500 bg-green-50/50 dark:bg-green-900/10'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-750'
              }`}
              style={{ animationDelay: `${i * 0.02}s` }}
            >
              <input
                type="checkbox"
                checked={selected.includes(site.id)}
                onChange={() => toggleSelect(site.id)}
                className="w-5 h-5 accent-blue-600 shrink-0 cursor-pointer"
              />
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shrink-0">
                <ShoppingBag size={18} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-gray-900 dark:text-white">{site.name}</span>
                  {site.recommended && (
                    <span className="inline-flex items-center gap-1 text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-2 py-0.5 rounded-full font-medium">
                      <Sparkles size={10} />
                      Recommandé
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <Tag size={11} className="text-gray-400" />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{site.category}</span>
                </div>
              </div>
              <AppButton
                variant={site.enabled ? 'success' : 'outline'}
                size="sm"
                onClick={() => toggleSite(site.id)}
              >
                {site.enabled ? (
                  <>
                    <Check size={14} />
                    Activé
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    Activer
                  </>
                )}
              </AppButton>
            </div>
          ))}
        </div>
      </AppCard>

      {/* CTA Bottom */}
      <div className="mt-8 bg-gradient-to-r from-[#1E40AF] to-blue-600 rounded-xl p-6 text-center text-white">
        <p className="font-bold text-lg mb-1">Besoin de surveiller plus de sites ?</p>
        <p className="text-blue-100 text-sm mb-4">
          Passez au plan Premium pour scanner 200+ sites et ne jamais rater une offre concurrente.
        </p>
        <AppButton variant="secondary" size="md" className="bg-white text-[#1E40AF] hover:bg-blue-50 border-none">
          Upgrader maintenant
        </AppButton>
      </div>
    </Layout>
  )
}
