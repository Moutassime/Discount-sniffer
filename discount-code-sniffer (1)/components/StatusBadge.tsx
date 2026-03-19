import React from 'react'
import { cn } from '@/lib/cn'

type Status = 'active' | 'pending' | 'connected' | 'disconnected' | 'pro' | 'new' | 'soon'

const statusConfig: Record<Status, { label: string; className: string }> = {
  active: { label: 'Actif', className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
  pending: { label: 'En attente', className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' },
  connected: { label: 'Connecté', className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
  disconnected: { label: 'Non connecté', className: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400' },
  pro: { label: 'Pro', className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
  new: { label: 'Nouveau', className: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' },
  soon: { label: 'Bientôt', className: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' },
}

interface StatusBadgeProps {
  status: Status
  className?: string
  label?: string
}

export default function StatusBadge({ status, className, label }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.className,
        className,
      )}
    >
      {label ?? config.label}
    </span>
  )
}
