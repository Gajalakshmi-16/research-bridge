'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  HeartIcon,
  UserIcon,
  BeakerIcon,
  DocumentTextIcon,
  TrashIcon,
  DocumentArrowDownIcon,
  CheckIcon
} from '@heroicons/react/24/outline'

export default function PatientFavorites() {
  const [selectedItems, setSelectedItems] = useState<{[key: string]: boolean}>({})
  const [showSummaryModal, setShowSummaryModal] = useState(false)

  // Mock favorites data
  const favorites = {
    researchers: [
      {
        id: 1,
        name: 'Dr. Sarah Johnson',
        specialty: 'Neuro-oncology',
        institution: 'Johns Hopkins University',
        location: 'Baltimore, MD',
        match: 92,
        publications: 156,
        expertise: ['Glioblastoma', 'Immunotherapy']
      },
      {
        id: 2,
        name: 'Dr. Michael Chen',
        specialty: 'Oncology Research',
        institution: 'Stanford Medical Center',
        location: 'Palo Alto, CA',
        match: 88,
        publications: 203,
        expertise: ['Cancer Immunology', 'Precision Medicine']
      }
    ],
    trials: [
      {
        id: 1,
        title: 'Phase II Study of Immunotherapy in Recurrent Glioblastoma',
        phase: 'Phase II',
        status: 'Recruiting',
        location: 'Multiple Sites',
        match: 94,
        principalInvestigator: 'Dr. Sarah Johnson'
      },
      {
        id: 2,
        title: 'Novel CAR-T Cell Therapy for Brain Tumors',
        phase: 'Phase I',
        status: 'Recruiting',
        location: 'Stanford, CA',
        match: 87,
        principalInvestigator: 'Dr. Michael Chen'
      }
    ],
    publications: [
      {
        id: 1,
        title: 'Novel Immunotherapy Approaches in Glioblastoma Treatment',
        authors: 'Johnson, S., Chen, M.',
        journal: 'Nature Medicine',
        date: '2024-10-15',
        match: 96,
        citations: 23
      },
      {
        id: 2,
        title: 'Biomarker-Driven Precision Medicine in Brain Tumor Research',
        authors: 'Chen, M., Johnson, S.',
        journal: 'Cell',
        date: '2024-09-20',
        match: 89,
        citations: 45
      }
    ]
  }

  const handleItemSelect = (type: string, id: number) => {
    const key = `${type}-${id}`
    setSelectedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const getSelectedCount = () => {
    return Object.values(selectedItems).filter(Boolean).length
  }

  const generateSummary = () => {
    const selected = Object.keys(selectedItems).filter(key => selectedItems[key])
    
    let summary = "# Medical Research Summary\n\n"
    summary += "This summary was generated from your saved favorites on MedConnect.\n\n"
    
    // Add selected researchers
    const selectedResearchers = selected
      .filter(key => key.startsWith('researcher-'))
      .map(key => parseInt(key.split('-')[1]))
      .map(id => favorites.researchers.find(r => r.id === id))
      .filter(Boolean)

    if (selectedResearchers.length > 0) {
      summary += "## Recommended Researchers\n\n"
      selectedResearchers.forEach(researcher => {
        if (researcher) {
          summary += `### ${researcher.name}\n`
          summary += `- **Specialty:** ${researcher.specialty}\n`
          summary += `- **Institution:** ${researcher.institution}\n`
          summary += `- **Location:** ${researcher.location}\n`
          summary += `- **Match Score:** ${researcher.match}%\n`
          summary += `- **Publications:** ${researcher.publications}\n`
          summary += `- **Expertise:** ${researcher.expertise.join(', ')}\n\n`
        }
      })
    }

    // Add selected trials
    const selectedTrials = selected
      .filter(key => key.startsWith('trial-'))
      .map(key => parseInt(key.split('-')[1]))
      .map(id => favorites.trials.find(t => t.id === id))
      .filter(Boolean)

    if (selectedTrials.length > 0) {
      summary += "## Clinical Trials of Interest\n\n"
      selectedTrials.forEach(trial => {
        if (trial) {
          summary += `### ${trial.title}\n`
          summary += `- **Phase:** ${trial.phase}\n`
          summary += `- **Status:** ${trial.status}\n`
          summary += `- **Location:** ${trial.location}\n`
          summary += `- **Match Score:** ${trial.match}%\n`
          summary += `- **Principal Investigator:** ${trial.principalInvestigator}\n\n`
        }
      })
    }

    // Add selected publications
    const selectedPublications = selected
      .filter(key => key.startsWith('publication-'))
      .map(key => parseInt(key.split('-')[1]))
      .map(id => favorites.publications.find(p => p.id === id))
      .filter(Boolean)

    if (selectedPublications.length > 0) {
      summary += "## Relevant Research Publications\n\n"
      selectedPublications.forEach(pub => {
        if (pub) {
          summary += `### ${pub.title}\n`
          summary += `- **Authors:** ${pub.authors}\n`
          summary += `- **Journal:** ${pub.journal}\n`
          summary += `- **Date:** ${pub.date}\n`
          summary += `- **Citations:** ${pub.citations}\n`
          summary += `- **Relevance:** ${pub.match}% match\n\n`
        }
      })
    }

    summary += "\n---\n\n"
    summary += "*This summary is for informational purposes only. Please discuss all treatment options with your healthcare provider.*\n"
    summary += `*Generated on ${new Date().toLocaleDateString()} from MedConnect*`

    return summary
  }

  const downloadSummary = () => {
    const summary = generateSummary()
    const blob = new Blob([summary], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'medical-research-summary.md'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    setShowSummaryModal(false)
  }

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
              <Link href="/patient/dashboard" className="text-gray-600 hover:text-primary-600">Dashboard</Link>
              <div className="w-8 h-8 bg-primary-600 rounded-full"></div>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <HeartIcon className="h-8 w-8 mr-3 text-red-500" />
              My Favorites
            </h1>
            <p className="text-gray-600 mt-2">Your saved researchers, clinical trials, and publications</p>
          </div>
          <div className="flex items-center space-x-4">
            {getSelectedCount() > 0 && (
              <button
                onClick={() => setShowSummaryModal(true)}
                className="btn-primary flex items-center"
              >
                <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                Generate Summary ({getSelectedCount()})
              </button>
            )}
          </div>
        </div>

        {/* Selection Instructions */}
        {getSelectedCount() === 0 && (
          <div className="card mb-8 bg-blue-50 border-blue-200">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <DocumentArrowDownIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-blue-800">Generate Summary for Your Doctor</h3>
                <p className="mt-1 text-sm text-blue-700">
                  Select researchers, clinical trials, and publications you'd like to discuss with your healthcare provider. 
                  We'll create a comprehensive summary you can download and bring to your appointment.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-8">
          {/* Researchers */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <UserIcon className="h-6 w-6 mr-2" />
              Saved Researchers ({favorites.researchers.length})
            </h2>
            <div className="space-y-4">
              {favorites.researchers.map((researcher) => (
                <div key={researcher.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedItems[`researcher-${researcher.id}`] || false}
                        onChange={() => handleItemSelect('researcher', researcher.id)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                    </div>
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                      <UserIcon className="h-8 w-8 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <Link href={`/researcher/${researcher.id}`} className="text-lg font-semibold text-gray-900 hover:text-primary-600">
                            {researcher.name}
                          </Link>
                          <p className="text-gray-600">{researcher.specialty} • {researcher.institution}</p>
                          <p className="text-gray-500 text-sm">{researcher.location}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {researcher.expertise.map((skill, index) => (
                              <span key={index} className="px-2 py-1 bg-primary-100 text-primary-800 rounded-full text-xs">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="text-right">
                            <div className="text-lg font-semibold text-green-600">{researcher.match}%</div>
                            <div className="text-sm text-gray-500">match</div>
                          </div>
                          <button className="text-red-500 hover:text-red-700">
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Trials */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <BeakerIcon className="h-6 w-6 mr-2" />
              Saved Clinical Trials ({favorites.trials.length})
            </h2>
            <div className="space-y-4">
              {favorites.trials.map((trial) => (
                <div key={trial.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedItems[`trial-${trial.id}`] || false}
                        onChange={() => handleItemSelect('trial', trial.id)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <Link href={`/trial/${trial.id}`} className="text-lg font-semibold text-gray-900 hover:text-primary-600">
                            {trial.title}
                          </Link>
                          <div className="flex items-center mt-2 space-x-3">
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                              {trial.phase}
                            </span>
                            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                              {trial.status}
                            </span>
                          </div>
                          <p className="text-gray-600 mt-2">Principal Investigator: {trial.principalInvestigator}</p>
                          <p className="text-gray-500 text-sm">{trial.location}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="text-right">
                            <div className="text-lg font-semibold text-green-600">{trial.match}%</div>
                            <div className="text-sm text-gray-500">match</div>
                          </div>
                          <button className="text-red-500 hover:text-red-700">
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Publications */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <DocumentTextIcon className="h-6 w-6 mr-2" />
              Saved Publications ({favorites.publications.length})
            </h2>
            <div className="space-y-4">
              {favorites.publications.map((publication) => (
                <div key={publication.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedItems[`publication-${publication.id}`] || false}
                        onChange={() => handleItemSelect('publication', publication.id)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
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
                        <div className="flex items-center space-x-3">
                          <div className="text-right">
                            <div className="text-lg font-semibold text-green-600">{publication.match}%</div>
                            <div className="text-sm text-gray-500">match</div>
                          </div>
                          <button className="text-red-500 hover:text-red-700">
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Summary Modal */}
      {showSummaryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Generate Medical Research Summary</h3>
              <p className="text-gray-600 mt-1">
                Create a comprehensive summary of your selected items to discuss with your healthcare provider.
              </p>
            </div>
            <div className="p-6 overflow-y-auto max-h-96">
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Summary will include:</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  {Object.keys(selectedItems).filter(key => selectedItems[key]).map(key => {
                    const [type, id] = key.split('-')
                    const item = type === 'researcher' 
                      ? favorites.researchers.find(r => r.id === parseInt(id))
                      : type === 'trial'
                      ? favorites.trials.find(t => t.id === parseInt(id))
                      : favorites.publications.find(p => p.id === parseInt(id))
                    
                    return (
                      <div key={key} className="flex items-center">
                        <CheckIcon className="h-4 w-4 text-green-500 mr-2" />
                        <span className="capitalize">{type}:</span>
                        <span className="ml-1 font-medium">
                          {item?.name || item?.title}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="text-sm text-gray-600">
                <p className="mb-2">
                  The summary will be formatted as a professional document that includes:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Researcher profiles with contact information and expertise</li>
                  <li>Clinical trial details with eligibility information</li>
                  <li>Relevant research publications with citations</li>
                  <li>Match scores and relevance ratings</li>
                </ul>
                <p className="mt-4 text-xs text-gray-500">
                  This summary is for informational purposes only and should be discussed with your healthcare provider.
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex space-x-3">
              <button 
                onClick={() => setShowSummaryModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={downloadSummary}
                className="flex-1 btn-primary flex items-center justify-center"
              >
                <DocumentArrowDownIcon className="h-5 w-5 mr-2" />
                Download Summary
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}