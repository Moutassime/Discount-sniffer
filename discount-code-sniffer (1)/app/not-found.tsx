import React from 'react'
import Link from 'next/link'
import { AlertCircle } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-4 text-center">
      <div className="w-24 h-24 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-6">
        <AlertCircle size={48} className="text-red-500 dark:text-red-400" />
      </div>
      <h1 className="text-6xl font-extrabold text-gray-900 dark:text-white mb-3">404</h1>
      <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">Page introuvable</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm text-pretty">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 bg-[#1E40AF] text-white px-6 py-3 rounded-lg font-medium text-sm hover:bg-[#1e3a8a] transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Retour au dashboard
      </Link>
    </div>
  )
}
