'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Zap, CheckCircle, AlertCircle, Clock, Download, RefreshCw, StopCircle } from 'lucide-react'
import { toast } from 'sonner'
import Layout from '@/components/Layout'
import AppButton from '@/components/AppButton'
import AppCard from '@/components/AppCard'

interface ScanEntry {
  id: number
  timestamp: string
  site: string
  status: 'ok' | 'found' | 'scanning'
  action: string
}

const sites = [
  'Amazon.fr', 'Zalando.fr', 'Cdiscount.fr', 'LaRedoute.fr', 'Fnac.fr',
  'Darty.fr', 'Boulanger.fr', 'Spartoo.fr', 'Asos.fr', 'Showroomprive.com',
  'Veepee.fr', 'ManoMano.fr', 'Leroy Merlin', 'Castorama.fr', 'Sarenza.com',
  'Nocibé.fr', 'Sephora.fr', 'Marionnaud.fr', 'Décathlon.fr', 'Rue du Commerce',
]

const codesFound = ['FLASH20', 'WEEKEND25', 'MODE30']

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  return [
    h.toString().padStart(2, '0'),
    m.toString().padStart(2, '0'),
    s.toString().padStart(2, '0'),
  ].join(':')
}

export default function ScanLive() {
  const [running, setRunning] = useState(true)
  const [elapsed, setElapsed] = useState(154)
  const [scanned, setScanned] = useState(47)
  const [codesCount, setCodesCount] = useState(2)
  const [alertsCount, setAlertsCount] = useState(1)
  const [logs, setLogs] = useState<ScanEntry[]>([
    { id: 1, timestamp: '00:02:34', site: 'Zalando.fr', status: 'found', action: 'Code FLASH20 trouvé' },
    { id: 2, timestamp: '00:02:21', site: 'Amazon.fr', status: 'ok', action: 'Aucun code actif' },
    { id: 3, timestamp: '00:02:10', site: 'LaRedoute.fr', status: 'found', action: 'Code WEEKEND25 trouvé' },
    { id: 4, timestamp: '00:01:58', site: 'Cdiscount.fr', status: 'ok', action: 'Aucun code actif' },
    { id: 5, timestamp: '00:01:45', site: 'Fnac.fr', status: 'ok', action: 'Aucun code actif' },
  ])
  const [autoScroll, setAutoScroll] = useState(true)
  const logsRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const counterRef = useRef(6)

  const scannedRef = useRef(scanned)
  const elapsedRef = useRef(elapsed)
  scannedRef.current = scanned
  elapsedRef.current = elapsed

  useEffect(() => {
    if (!running) return
    intervalRef.current = setInterval(() => {
      setElapsed((e) => e + 1)
      if (scannedRef.current < 127) {
        const add = Math.random() > 0.6
        if (add) {
          setScanned((s) => Math.min(s + 1, 127))
          const site = sites[Math.floor(Math.random() * sites.length)]
          const isFound = Math.random() > 0.85
          const entry: ScanEntry = {
            id: counterRef.current++,
            timestamp: formatTime(elapsedRef.current + 1),
            site,
            status: isFound ? 'found' : 'ok',
            action: isFound
              ? `Code ${codesFound[Math.floor(Math.random() * codesFound.length)]} trouvé`
              : 'Aucun code actif',
          }
          if (isFound) {
            setCodesCount((c) => c + 1)
            setAlertsCount((a) => a + 1)
            toast.success(`Code détecté sur ${site} !`)
          }
          setLogs((prev) => [entry, ...prev.slice(0, 49)])
        }
      }
    }, 800)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [running])

  useEffect(() => {
    if (autoScroll && logsRef.current) {
      logsRef.current.scrollTop = 0
    }
  }, [logs, autoScroll])

  const handleStop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setRunning(false)
    toast('Scan arrêté.')
  }

  const handleRestart = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setRunning(false)
    setScanned(0)
    setCodesCount(0)
    setAlertsCount(0)
    setElapsed(0)
    setLogs([])
    counterRef.current = 1
    // small delay so state resets before restarting
    setTimeout(() => setRunning(true), 50)
    toast.success('Nouveau scan lancé !')
  }

  const progress = Math.round((scanned / 127) * 100)

  const statCards = [
    { label: 'Sites scannés', value: `${scanned}/127`, icon: CheckCircle, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Codes trouvés', value: codesCount, icon: Zap, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'Temps écoulé', value: formatTime(elapsed), icon: Clock, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
    { label: 'Alertes générées', value: alertsCount, icon: AlertCircle, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
  ]

  return (
    <Layout>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Scan en temps réel</h1>
            {running && (
              <span className="inline-flex items-center gap-1.5 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                Live
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Surveillance automatique de 127 sites concurrents
          </p>
        </div>
        <div className="flex items-center gap-2">
          {running ? (
            <AppButton variant="danger" size="sm" onClick={handleStop}>
              <StopCircle size={16} />
              Arrêter
            </AppButton>
          ) : (
            <AppButton variant="primary" size="sm" onClick={handleRestart}>
              <RefreshCw size={16} />
              Nouveau scan
            </AppButton>
          )}
          <AppButton variant="outline" size="sm" onClick={() => toast.success('Rapport téléchargé !')}>
            <Download size={16} />
            Rapport
          </AppButton>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <AppCard key={label} className="p-4">
            <div className={`w-9 h-9 rounded-lg ${bg} flex items-center justify-center mb-3`}>
              <Icon size={18} className={color} />
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
          </AppCard>
        ))}
      </div>

      {/* Progress */}
      <AppCard className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-900 dark:text-white text-sm">
            Progression globale
          </h2>
          <span className="text-sm font-bold text-[#10B981]">{progress}%</span>
        </div>
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#10B981] to-emerald-400 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          {scanned} sur 127 sites analysés
        </p>
      </AppCard>

      {/* Logs */}
      <AppCard className="p-0 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white text-sm">
            Activité en direct
          </h2>
          <label className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 cursor-pointer">
            <input
              type="checkbox"
              checked={autoScroll}
              onChange={(e) => setAutoScroll(e.target.checked)}
              className="accent-blue-600 w-3.5 h-3.5"
            />
            Auto-scroll
          </label>
        </div>
        <div
          ref={logsRef}
          className="max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700"
        >
          {logs.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center gap-4 px-5 py-3 text-sm transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/30"
            >
              <span className="font-mono text-xs text-gray-400 dark:text-gray-500 shrink-0 w-16">
                {entry.timestamp}
              </span>
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="font-medium text-gray-900 dark:text-white truncate">{entry.site}</span>
              </div>
              <span
                className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  entry.status === 'found'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                    : entry.status === 'scanning'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                }`}
              >
                {entry.action}
              </span>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="px-5 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
              En attente du démarrage du scan...
            </div>
          )}
        </div>
      </AppCard>
    </Layout>
  )
}
