'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  MagnifyingGlassIcon, 
  UserGroupIcon, 
  DocumentTextIcon,
  BeakerIcon,
  ChatBubbleLeftRightIcon,
  PlusIcon
} from '@heroicons/react/24/outline'

export default function ResearcherDashboard() {
  const [collaborationOpen, setCollaborationOpen] = useState(true)

  // Mock data
  const recentPublications = [
    {
      id: 1,
      title: 'Novel Immunotherapy Approaches in Glioblastoma Treatment',
      journal: 'Nature Medicine',
      date: '2024-10-15',
      citations: 23
    },
    {
      id: 2,
      title: 'Biomarker Discovery in Brain Tumor Research',
      journal: 'Cell',
      date: '2024-09-20',
      citations: 45
    }
  ]

  const collaborationRequests = [
    {
      id: 1,
      name: 'Dr. Emily Rodriguez',
      institution: 'Mayo Clinic',
      expertise: 'Neuro-oncology',
      message: 'Interested in collaborating on glioblastoma research'
    }
  ]

  const patientQuestions = [
    {
      id: 1,
      question: 'What are the latest treatments for glioblastoma?',
      category: 'Oncology',
      responses: 3,
      timeAgo: '2 hours ago'
    },
    {
      id: 2,
      question: 'Are there any dietary recommendations during immunotherapy?',
      category: 'Nutrition',
      responses: 1,
      timeAgo: '5 hours ago'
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
              <Link href="/researcher/profile" className="text-gray-600 hover:text-primary-600">My Profile</Link>
              <div className="w-8 h-8 bg-primary-600 rounded-full"></div>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, Dr. Smith</h1>
            <p className="text-gray-600 mt-2">Neuro-oncology Researcher • Johns Hopkins University</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <span className="text-sm text-gray-600 mr-2">Open for collaboration:</span>
              <button
                onClick={() => setCollaborationOpen(!collaborationOpen)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  collaborationOpen ? 'bg-primary-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    collaborationOpen ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Publications */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Publications</h2>
                <Link href="/researcher/publications" className="text-primary-600 hover:text-primary-700">
                  Manage Publications
                </Link>
              </div>
              <div className="space-y-4">
                {recentPublications.map((pub) => (
                  <div key={pub.id} className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-2">{pub.title}</h3>
                    <div className="flex items-center text-sm text-gray-600">
                      <span>{pub.journal}</span>
                      <span className="mx-2">•</span>
                      <span>{pub.date}</span>
                      <span className="mx-2">•</span>
                      <span>{pub.citations} citations</span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 flex items-center text-primary-600 hover:text-primary-700">
                <PlusIcon className="h-4 w-4 mr-1" />
                Add Publication
              </button>
            </div>

            {/* Patient Questions */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Patient Questions in Your Field</h2>
                <Link href="/forum?filter=my-expertise" className="text-primary-600 hover:text-primary-700">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {patientQuestions.map((question) => (
                  <div key={question.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <Link href={`/forum/question/${question.id}`} className="text-gray-900 hover:text-primary-600">
                          {question.question}
                        </Link>
                        <div className="flex items-center mt-2 text-sm text-gray-500">
                          <span className="px-2 py-1 bg-gray-100 rounded text-xs">{question.category}</span>
                          <span className="mx-2">•</span>
                          <span>{question.responses} responses</span>
                          <span className="mx-2">•</span>
                          <span>{question.timeAgo}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Collaboration Requests */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Collaboration Requests</h3>
              {collaborationRequests.length > 0 ? (
                <div className="space-y-4">
                  {collaborationRequests.map((request) => (
                    <div key={request.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="font-medium text-gray-900">{request.name}</div>
                      <div className="text-sm text-gray-600">{request.institution}</div>
                      <div className="text-sm text-gray-600 mb-2">{request.expertise}</div>
                      <p className="text-sm text-gray-700 mb-3">{request.message}</p>
                      <div className="flex space-x-2">
                        <button className="btn-primary text-xs py-1 px-3">Accept</button>
                        <button className="btn-secondary text-xs py-1 px-3">Decline</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-sm">No pending requests</p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link href="/search?type=researchers" className="flex items-center text-gray-700 hover:text-primary-600">
                  <UserGroupIcon className="h-5 w-5 mr-3" />
                  Find Collaborators
                </Link>
                <Link href="/researcher/trials" className="flex items-center text-gray-700 hover:text-primary-600">
                  <BeakerIcon className="h-5 w-5 mr-3" />
                  Manage Clinical Trials
                </Link>
                <Link href="/forum" className="flex items-center text-gray-700 hover:text-primary-600">
                  <ChatBubbleLeftRightIcon className="h-5 w-5 mr-3" />
                  Join Discussions
                </Link>
                <Link href="/researcher/profile" className="flex items-center text-gray-700 hover:text-primary-600">
                  <DocumentTextIcon className="h-5 w-5 mr-3" />
                  Edit Profile
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Impact</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Publications</span>
                  <span className="font-medium">156</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Citations</span>
                  <span className="font-medium">2,341</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Collaborations</span>
                  <span className="font-medium">23</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Patient Interactions</span>
                  <span className="font-medium">89</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}