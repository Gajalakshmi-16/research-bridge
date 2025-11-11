'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  MapPinIcon,
  EnvelopeIcon,
  DocumentTextIcon,
  BeakerIcon,
  UserGroupIcon,
  StarIcon,
  HeartIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline'

export default function ResearcherProfile({ params }: { params: { id: string } }) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [showCollaborationModal, setShowCollaborationModal] = useState(false)

  // Mock researcher data - in real app, fetch based on params.id
  const researcher = {
    id: params.id,
    name: 'Dr. Sarah Johnson',
    title: 'Professor of Neuro-oncology',
    institution: 'Johns Hopkins University School of Medicine',
    department: 'Department of Neurosurgery',
    location: 'Baltimore, MD',
    email: 'sjohnson@jhmi.edu',
    phone: '+1 (410) 955-5000',
    bio: 'Dr. Sarah Johnson is a leading researcher in neuro-oncology with over 15 years of experience in glioblastoma research. Her work focuses on developing novel immunotherapy approaches and precision medicine strategies for brain tumor patients.',
    expertise: ['Glioblastoma', 'Immunotherapy', 'Brain Tumors', 'Precision Medicine', 'Clinical Trials'],
    openForCollaboration: true,
    acceptingPatients: true,
    publications: 156,
    citations: 2341,
    hIndex: 45,
    yearsExperience: 15,
    image: '/api/placeholder/128/128'
  }

  const publications = [
    {
      id: 1,
      title: 'Novel Immunotherapy Approaches in Glioblastoma Treatment: A Comprehensive Review',
      journal: 'Nature Medicine',
      date: '2024-10-15',
      citations: 23,
      pmid: '12345678',
      doi: '10.1038/s41591-024-01234-5'
    },
    {
      id: 2,
      title: 'Biomarker-Driven Precision Medicine in Recurrent Glioblastoma',
      journal: 'Cell',
      date: '2024-09-20',
      citations: 45,
      pmid: '12345679',
      doi: '10.1016/j.cell.2024.09.012'
    },
    {
      id: 3,
      title: 'Phase II Trial Results: CAR-T Cell Therapy in Brain Tumors',
      journal: 'New England Journal of Medicine',
      date: '2024-08-10',
      citations: 67,
      pmid: '12345680',
      doi: '10.1056/NEJMoa2024001'
    }
  ]

  const clinicalTrials = [
    {
      id: 1,
      title: 'Phase II Study of Immunotherapy in Recurrent Glioblastoma',
      phase: 'Phase II',
      status: 'Recruiting',
      nctId: 'NCT05123456',
      condition: 'Glioblastoma Multiforme',
      enrollment: 120
    },
    {
      id: 2,
      title: 'Biomarker-Guided Treatment Selection in Brain Tumors',
      phase: 'Phase I/II',
      status: 'Active, not recruiting',
      nctId: 'NCT05123457',
      condition: 'Recurrent Brain Tumors',
      enrollment: 60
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
              <div className="w-8 h-8 bg-primary-600 rounded-full"></div>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="card mb-8">
          <div className="flex items-start space-x-6">
            <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center">
              <UserGroupIcon className="h-16 w-16 text-gray-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{researcher.name}</h1>
                  <p className="text-xl text-gray-600 mt-1">{researcher.title}</p>
                  <p className="text-gray-600">{researcher.institution}</p>
                  <p className="text-gray-600">{researcher.department}</p>
                  <div className="flex items-center mt-3 text-gray-500">
                    <MapPinIcon className="h-5 w-5 mr-2" />
                    {researcher.location}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setIsFavorited(!isFavorited)}
                    className={`p-2 rounded-full ${isFavorited ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                  >
                    <HeartIcon className={`h-6 w-6 ${isFavorited ? 'fill-current' : ''}`} />
                  </button>
                  <button className="btn-secondary flex items-center">
                    <EnvelopeIcon className="h-5 w-5 mr-2" />
                    Contact
                  </button>
                  <button 
                    onClick={() => setShowCollaborationModal(true)}
                    className="btn-primary flex items-center"
                  >
                    <UserGroupIcon className="h-5 w-5 mr-2" />
                    Request Collaboration
                  </button>
                </div>
              </div>
              
              {/* Status Badges */}
              <div className="flex items-center space-x-3 mt-4">
                {researcher.openForCollaboration && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                    Open for collaboration
                  </span>
                )}
                {researcher.acceptingPatients && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    Accepting patients
                  </span>
                )}
              </div>

              {/* Expertise Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {researcher.expertise.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed">{researcher.bio}</p>
            </div>

            {/* Publications */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <DocumentTextIcon className="h-6 w-6 mr-2" />
                  Recent Publications
                </h2>
                <Link href={`/researcher/${researcher.id}/publications`} className="text-primary-600 hover:text-primary-700">
                  View All ({researcher.publications})
                </Link>
              </div>
              <div className="space-y-4">
                {publications.map((pub) => (
                  <div key={pub.id} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-2">{pub.title}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <span className="font-medium">{pub.journal}</span>
                      <span className="mx-2">•</span>
                      <span>{pub.date}</span>
                      <span className="mx-2">•</span>
                      <span>{pub.citations} citations</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <a href={`https://pubmed.ncbi.nlm.nih.gov/${pub.pmid}`} 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="text-primary-600 hover:text-primary-700">
                        PubMed: {pub.pmid}
                      </a>
                      <a href={`https://doi.org/${pub.doi}`} 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="text-primary-600 hover:text-primary-700">
                        DOI: {pub.doi}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinical Trials */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <BeakerIcon className="h-6 w-6 mr-2" />
                  Clinical Trials
                </h2>
                <Link href={`/researcher/${researcher.id}/trials`} className="text-primary-600 hover:text-primary-700">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {clinicalTrials.map((trial) => (
                  <div key={trial.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">{trial.title}</h3>
                        <div className="flex items-center space-x-3 text-sm">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full font-medium">
                            {trial.phase}
                          </span>
                          <span className={`px-2 py-1 rounded-full font-medium ${
                            trial.status === 'Recruiting' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {trial.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div><span className="font-medium">Condition:</span> {trial.condition}</div>
                      <div><span className="font-medium">Enrollment:</span> {trial.enrollment} participants</div>
                      <div>
                        <span className="font-medium">ClinicalTrials.gov:</span> 
                        <a href={`https://clinicaltrials.gov/ct2/show/${trial.nctId}`} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="text-primary-600 hover:text-primary-700 ml-1">
                          {trial.nctId}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <a href={`mailto:${researcher.email}`} className="text-primary-600 hover:text-primary-700 ml-2">
                    {researcher.email}
                  </a>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Phone:</span>
                  <span className="text-gray-600 ml-2">{researcher.phone}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Institution:</span>
                  <span className="text-gray-600 ml-2">{researcher.institution}</span>
                </div>
              </div>
            </div>

            {/* Research Metrics */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Research Metrics</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Publications</span>
                  <span className="font-medium">{researcher.publications}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Citations</span>
                  <span className="font-medium">{researcher.citations.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">h-index</span>
                  <span className="font-medium">{researcher.hIndex}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-medium">{researcher.yearsExperience} years</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary flex items-center justify-center">
                  <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2" />
                  Send Message
                </button>
                <button className="w-full btn-secondary flex items-center justify-center">
                  <DocumentTextIcon className="h-5 w-5 mr-2" />
                  View All Publications
                </button>
                <button className="w-full btn-secondary flex items-center justify-center">
                  <BeakerIcon className="h-5 w-5 mr-2" />
                  View Clinical Trials
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Collaboration Request Modal */}
      {showCollaborationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Collaboration</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Research collaboration opportunity"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe your collaboration proposal..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button 
                onClick={() => setShowCollaborationModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowCollaborationModal(false)}
                className="flex-1 btn-primary"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}