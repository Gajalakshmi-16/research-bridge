'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MagnifyingGlassIcon, UserGroupIcon, BeakerIcon } from '@heroicons/react/24/outline'

export default function Home() {
  const [userType, setUserType] = useState<'patient' | 'researcher' | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BeakerIcon className="h-8 w-8 text-primary-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">MedConnect</h1>
            </div>
            <nav className="flex space-x-8">
              <Link href="/search" className="text-gray-600 hover:text-primary-600">Search</Link>
              <Link href="/forum" className="text-gray-600 hover:text-primary-600">Forum</Link>
              <Link href="/login" className="btn-primary">Login</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 sm:text-6xl">
            Connecting Patients with 
            <span className="text-primary-600"> Medical Research</span>
          </h2>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Bridge the gap between patients seeking answers and researchers advancing medicine. 
            Find experts, clinical trials, and join discussions that matter.
          </p>
        </div>

        {/* User Type Selection */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-center text-gray-900 mb-8">
            I am a...
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Patient Card */}
            <div className="card hover:shadow-lg transition-shadow cursor-pointer"
                 onClick={() => setUserType('patient')}>
              <div className="text-center">
                <UserGroupIcon className="h-16 w-16 text-primary-600 mx-auto mb-4" />
                <h4 className="text-2xl font-semibold text-gray-900 mb-4">Patient</h4>
                <p className="text-gray-600 mb-6">
                  Find researchers, clinical trials, and connect with experts in your condition
                </p>
                <Link href="/patient/dashboard" className="btn-primary w-full">
                  Enter as Patient
                </Link>
              </div>
            </div>

            {/* Researcher Card */}
            <div className="card hover:shadow-lg transition-shadow cursor-pointer"
                 onClick={() => setUserType('researcher')}>
              <div className="text-center">
                <BeakerIcon className="h-16 w-16 text-primary-600 mx-auto mb-4" />
                <h4 className="text-2xl font-semibold text-gray-900 mb-4">Researcher</h4>
                <p className="text-gray-600 mb-6">
                  Connect with patients, collaborate with peers, and share your research
                </p>
                <Link href="/researcher/dashboard" className="btn-primary w-full">
                  Enter as Researcher
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Search */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search researchers, trials, or topics..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <Link href="/search" className="btn-primary w-full mt-4">
            Start Searching
          </Link>
        </div>
      </main>
    </div>
  )
}