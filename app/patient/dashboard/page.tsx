'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  MagnifyingGlassIcon, 
  HeartIcon, 
  MapPinIcon,
  StarIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline'

export default function PatientDashboard() {
  const [searchQuery, setSearchQuery] = useState('')

  // Mock data for demonstration
  const topResearchers = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Oncology',
      institution: 'Johns Hopkins',
      match: 92,
      location: 'Baltimore, MD',
      publications: 156
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Neurology',
      institution: 'Stanford Medical',
      match: 88,
      location: 'Palo Alto, CA',
      publications: 203
    }
  ]

  const clinicalTrials = [
    {
      id: 1,
      title: 'Immunotherapy for Glioblastoma',
      phase: 'Phase II',
      location: 'Multiple Sites',
      match: 85,
      enrolling: true
    },
    {
      id: 2,
      title: 'Novel Treatment for Brain Tumors',
      phase: 'Phase I',
      location: 'Boston, MA',
      match: 78,
      enrolling: true
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link href="/" className="text-2xl font-bold text-primary-600">
              MedConnect
            </Link>
            <nav className="flex items-center space-x-6">
              <Link href="/search" className="text-gray-600 hover:text-primary-600">Search</Link>
              <Link href="/forum" className="text-gray-600 hover:text-primary-600">Forum</Link>
              <Link href="/patient/favorites" className="text-gray-600 hover:text-primary-600">Favorites</Link>
              <div className="w-8 h-8 bg-primary-600 rounded-full"></div>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, Patient</h1>
          <p className="text-gray-600 mt-2">Find researchers and clinical trials that match your needs</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for conditions, treatments, or researchers..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm cursor-pointer hover:bg-primary-200">
              Glioblastoma
            </span>
            <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm cursor-pointer hover:bg-primary-200">
              Immunotherapy
            </span>
            <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm cursor-pointer hover:bg-primary-200">
              Clinical Trials
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Top Researchers */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Top Researchers Near You</h2>
              <Link href="/search?type=researchers" className="text-primary-600 hover:text-primary-700">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {topResearchers.map((researcher) => (
                <div key={researcher.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <Link href={`/researcher/${researcher.id}`} className="text-lg font-medium text-gray-900 hover:text-primary-600">
                        {researcher.name}
                      </Link>
                      <p className="text-gray-600">{researcher.specialty} • {researcher.institution}</p>
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <MapPinIcon className="h-4 w-4 mr-1" />
                        {researcher.location}
                        <span className="mx-2">•</span>
                        {researcher.publications} publications
                      </div>
                    </div>
                    <div className="flex items-center">
                      <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                      <span className="text-sm font-medium text-green-600">{researcher.match}% match</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Trials */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Relevant Clinical Trials</h2>
              <Link href="/search?type=trials" className="text-primary-600 hover:text-primary-700">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {clinicalTrials.map((trial) => (
                <div key={trial.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <Link href={`/trial/${trial.id}`} className="text-lg font-medium text-gray-900 hover:text-primary-600">
                        {trial.title}
                      </Link>
                      <p className="text-gray-600">{trial.phase}</p>
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <MapPinIcon className="h-4 w-4 mr-1" />
                        {trial.location}
                        {trial.enrolling && (
                          <>
                            <span className="mx-2">•</span>
                            <span className="text-green-600 font-medium">Enrolling</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                      <span className="text-sm font-medium text-green-600">{trial.match}% match</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Link href="/forum" className="card hover:shadow-lg transition-shadow text-center">
            <ChatBubbleLeftRightIcon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Join Discussions</h3>
            <p className="text-gray-600">Connect with others and ask questions</p>
          </Link>
          
          <Link href="/patient/favorites" className="card hover:shadow-lg transition-shadow text-center">
            <HeartIcon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">My Favorites</h3>
            <p className="text-gray-600">View saved researchers and trials</p>
          </Link>
          
          <Link href="/search" className="card hover:shadow-lg transition-shadow text-center">
            <MagnifyingGlassIcon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Advanced Search</h3>
            <p className="text-gray-600">Find specific expertise and trials</p>
          </Link>
        </div>
      </main>
    </div>
  )
}