'use client'

import React from 'react'
import { cn } from '@/lib/cn'

interface AppCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
}

export default function AppCard({ children, className, hover = false, onClick }: AppCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-6 transition-all duration-200',
        hover && 'hover:shadow-md hover:border-blue-300 dark:hover:border-blue-600 cursor-pointer',
        className,
      )}
    >
      {children}
    </div>
  )
}
