'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  MapPinIcon,
  StarIcon,
  UserIcon,
  BeakerIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchType, setSearchType] = useState<'all' | 'researchers' | 'trials' | 'publications'>('all')
  const [userType, setUserType] = useState<'patient' | 'researcher'>('patient')
  const [location, setLocation] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  // Mock search results with matching scores
  const searchResults = {
    researchers: [
      {
        id: 1,
        name: 'Dr. Sarah Johnson',
        specialty: 'Neuro-oncology',
        institution: 'Johns Hopkins University',
        location: 'Baltimore, MD',
        match: 92,
        publications: 156,
        trials: 12,
        expertise: ['Glioblastoma', 'Immunotherapy', 'Brain Tumors'],
        openForCollaboration: true,
        image: '/api/placeholder/64/64'
      },
      {
        id: 2,
        name: 'Dr. Michael Chen',
        specialty: 'Oncology Research',
        institution: 'Stanford Medical Center',
        location: 'Palo Alto, CA',
        match: 88,
        publications: 203,
        trials: 8,
        expertise: ['Cancer Immunology', 'Precision Medicine', 'Clinical Trials'],
        openForCollaboration: false,
        image: '/api/placeholder/64/64'
      },
      {
        id: 3,
        name: 'Dr. Emily Rodriguez',
        specialty: 'Neurosurgery',
        institution: 'Mayo Clinic',
        location: 'Rochester, MN',
        match: 85,
        publications: 89,
        trials: 15,
        expertise: ['Brain Surgery', 'Tumor Resection', 'Minimally Invasive'],
        openForCollaboration: true,
        image: '/api/placeholder/64/64'
      }
    ],
    trials: [
      {
        id: 1,
        title: 'Phase II Study of Immunotherapy in Recurrent Glioblastoma',
        phase: 'Phase II',
        status: 'Recruiting',
        location: 'Multiple Sites (5 locations)',
        match: 94,
        principalInvestigator: 'Dr. Sarah Johnson',
        estimatedEnrollment: 120,
        condition: 'Glioblastoma Multiforme',
        intervention: 'Immunotherapy + Standard Care'
      },
      {
        id: 2,
        title: 'Novel CAR-T Cell Therapy for Brain Tumors',
        phase: 'Phase I',
        status: 'Recruiting',
        location: 'Stanford, CA',
        match: 87,
        principalInvestigator: 'Dr. Michael Chen',
        estimatedEnrollment: 30,
        condition: 'Recurrent Brain Tumors',
        intervention: 'CAR-T Cell Therapy'
      }
    ],
    publications: [
      {
        id: 1,
        title: 'Breakthrough Immunotherapy Approaches in Glioblastoma Treatment: A Comprehensive Review',
        authors: 'Johnson, S., Chen, M., Rodriguez, E.',
        journal: 'Nature Medicine',
        date: '2024-10-15',
        match: 96,
        citations: 23,
        abstract: 'Recent advances in immunotherapy have shown promising results...'
      },
      {
        id: 2,
        title: 'Biomarker-Driven Precision Medicine in Brain Tumor Research',
        authors: 'Chen, M., Johnson, S.',
        journal: 'Cell',
        date: '2024-09-20',
        match: 89,
        citations: 45,
        abstract: 'Identification of novel biomarkers for personalized treatment...'
      }
    ]
  }

  const getFilteredResults = () => {
    if (searchType === 'all') {
      return {
        researchers: searchResults.researchers,
        trials: searchResults.trials,
        publications: searchResults.publications
      }
    }
    return { [searchType]: searchResults[searchType] }
  }

  const filteredResults = getFilteredResults()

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
              <Link href="/forum" className="text-gray-600 hover:text-primary-600">Forum</Link>
              <Link href={`/${userType}/dashboard`} className="text-gray-600 hover:text-primary-600">Dashboard</Link>
              <div className="w-8 h-8 bg-primary-600 rounded-full"></div>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Search Medical Research</h1>
          
          {/* User Type Toggle */}
          <div className="flex items-center mb-6">
            <span className="text-sm text-gray-600 mr-4">Searching as:</span>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setUserType('patient')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  userType === 'patient' 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Patient
              </button>
              <button
                onClick={() => setUserType('researcher')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  userType === 'researcher' 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Researcher
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={userType === 'patient' 
                  ? "Search conditions, treatments, or specialists..." 
                  : "Search researchers, collaborators, or expertise..."
                }
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center"
            >
              <FunnelIcon className="h-5 w-5 mr-2" />
              Filters
            </button>
          </div>

          {/* Search Type Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-4">
            {['all', 'researchers', 'trials', 'publications'].map((type) => (
              <button
                key={type}
                onClick={() => setSearchType(type as any)}
                className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                  searchType === type 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="card mb-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, State or ZIP"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option>All Specialties</option>
                    <option>Oncology</option>
                    <option>Neurology</option>
                    <option>Cardiology</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option>Any</option>
                    <option>Open for Collaboration</option>
                    <option>Accepting Patients</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Search Results */}
        <div className="space-y-8">
          {/* Researchers Results */}
          {filteredResults.researchers && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <UserIcon className="h-5 w-5 mr-2" />
                Researchers ({filteredResults.researchers.length})
              </h2>
              <div className="space-y-4">
                {filteredResults.researchers.map((researcher) => (
                  <div key={researcher.id} className="card hover:shadow-lg transition-shadow">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                        <UserIcon className="h-8 w-8 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <Link href={`/researcher/${researcher.id}`} className="text-xl font-semibold text-gray-900 hover:text-primary-600">
                              {researcher.name}
                            </Link>
                            <p className="text-gray-600">{researcher.specialty} • {researcher.institution}</p>
                            <div className="flex items-center mt-2 text-sm text-gray-500">
                              <MapPinIcon className="h-4 w-4 mr-1" />
                              {researcher.location}
                              <span className="mx-2">•</span>
                              {researcher.publications} publications
                              <span className="mx-2">•</span>
                              {researcher.trials} clinical trials
                            </div>
                            <div className="flex flex-wrap gap-2 mt-3">
                              {researcher.expertise.map((skill, index) => (
                                <span key={index} className="px-2 py-1 bg-primary-100 text-primary-800 rounded-full text-xs">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center mb-2">
                              <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                              <span className="text-lg font-semibold text-green-600">{researcher.match}%</span>
                              <span className="text-sm text-gray-500 ml-1">match</span>
                            </div>
                            {researcher.openForCollaboration && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                Open for collaboration
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex space-x-3 mt-4">
                          <Link href={`/researcher/${researcher.id}`} className="btn-primary">
                            View Profile
                          </Link>
                          <button className="btn-secondary">
                            {userType === 'patient' ? 'Contact' : 'Collaborate'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Clinical Trials Results */}
          {filteredResults.trials && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <BeakerIcon className="h-5 w-5 mr-2" />
                Clinical Trials ({filteredResults.trials.length})
              </h2>
              <div className="space-y-4">
                {filteredResults.trials.map((trial) => (
                  <div key={trial.id} className="card hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <Link href={`/trial/${trial.id}`} className="text-xl font-semibold text-gray-900 hover:text-primary-600">
                              {trial.title}
                            </Link>
                            <div className="flex items-center mt-2 space-x-4 text-sm text-gray-600">
                              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                                {trial.phase}
                              </span>
                              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full font-medium">
                                {trial.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center mb-2">
                              <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                              <span className="text-lg font-semibold text-green-600">{trial.match}%</span>
                              <span className="text-sm text-gray-500 ml-1">match</span>
                            </div>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                          <div>
                            <span className="font-medium">Principal Investigator:</span> {trial.principalInvestigator}
                          </div>
                          <div>
                            <span className="font-medium">Enrollment:</span> {trial.estimatedEnrollment} participants
                          </div>
                          <div>
                            <span className="font-medium">Condition:</span> {trial.condition}
                          </div>
                          <div>
                            <span className="font-medium">Intervention:</span> {trial.intervention}
                          </div>
                        </div>
                        <div className="flex items-center text-sm text-gray-500 mb-4">
                          <MapPinIcon className="h-4 w-4 mr-1" />
                          {trial.location}
                        </div>
                        <div className="flex space-x-3">
                          <Link href={`/trial/${trial.id}`} className="btn-primary">
                            View Details
                          </Link>
                          <button className="btn-secondary">
                            Check Eligibility
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Publications Results */}
          {filteredResults.publications && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <DocumentTextIcon className="h-5 w-5 mr-2" />
                Publications ({filteredResults.publications.length})
              </h2>
              <div className="space-y-4">
                {filteredResults.publications.map((publication) => (
                  <div key={publication.id} className="card hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <Link href={`/publication/${publication.id}`} className="text-lg font-semibold text-gray-900 hover:text-primary-600">
                              {publication.title}
                            </Link>
                            <p className="text-gray-600 mt-1">{publication.authors}</p>
                            <div className="flex items-center mt-2 text-sm text-gray-500">
                              <span className="font-medium">{publication.journal}</span>
                              <span className="mx-2">•</span>
                              <span>{publication.date}</span>
                              <span className="mx-2">•</span>
                              <span>{publication.citations} citations</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center">
                              <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                              <span className="text-lg font-semibold text-green-600">{publication.match}%</span>
                              <span className="text-sm text-gray-500 ml-1">match</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm mb-4">{publication.abstract}</p>
                        <div className="flex space-x-3">
                          <Link href={`/publication/${publication.id}`} className="btn-primary">
                            Read Full Text
                          </Link>
                          <button className="btn-secondary">
                            Save to Favorites
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}