'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  ChatBubbleLeftRightIcon,
  PlusIcon,
  FunnelIcon,
  ClockIcon,
  UserIcon,
  HeartIcon,
  EyeIcon
} from '@heroicons/react/24/outline'

export default function ForumPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('recent')
  const [userType] = useState<'patient' | 'researcher'>('patient') // This would come from auth

  const categories = [
    { id: 'all', name: 'All Discussions', count: 156 },
    { id: 'glioblastoma', name: 'Glioblastoma', count: 45 },
    { id: 'immunotherapy', name: 'Immunotherapy', count: 32 },
    { id: 'clinical-trials', name: 'Clinical Trials', count: 28 },
    { id: 'nutrition', name: 'Nutrition & Diet', count: 23 },
    { id: 'side-effects', name: 'Side Effects', count: 18 },
    { id: 'research', name: 'Research Updates', count: 10 }
  ]

  const discussions = [
    {
      id: 1,
      title: 'What are the latest treatments for glioblastoma?',
      author: 'PatientJohn',
      authorType: 'patient',
      category: 'glioblastoma',
      replies: 12,
      views: 234,
      lastActivity: '2 hours ago',
      isAnswered: true,
      expertReplies: 3,
      preview: 'I was recently diagnosed and looking for information about the newest treatment options...'
    },
    {
      id: 2,
      title: 'Dietary recommendations during immunotherapy treatment',
      author: 'CaregiverMary',
      authorType: 'patient',
      category: 'nutrition',
      replies: 8,
      views: 156,
      lastActivity: '4 hours ago',
      isAnswered: false,
      expertReplies: 1,
      preview: 'My husband is starting immunotherapy next week. Are there specific foods he should avoid?'
    },
    {
      id: 3,
      title: 'New CAR-T cell therapy results published',
      author: 'Dr. Sarah Johnson',
      authorType: 'researcher',
      category: 'research',
      replies: 15,
      views: 445,
      lastActivity: '6 hours ago',
      isAnswered: false,
      expertReplies: 8,
      preview: 'Exciting new results from our Phase II trial showing promising outcomes...'
    },
    {
      id: 4,
      title: 'Managing fatigue during treatment - tips needed',
      author: 'Fighter2024',
      authorType: 'patient',
      category: 'side-effects',
      replies: 22,
      views: 378,
      lastActivity: '1 day ago',
      isAnswered: true,
      expertReplies: 2,
      preview: 'The fatigue is overwhelming. What strategies have worked for others?'
    },
    {
      id: 5,
      title: 'Clinical trial eligibility questions',
      author: 'HopefulPatient',
      authorType: 'patient',
      category: 'clinical-trials',
      replies: 6,
      views: 189,
      lastActivity: '1 day ago',
      isAnswered: false,
      expertReplies: 1,
      preview: 'I found a trial that looks promising but not sure if I qualify...'
    }
  ]

  const filteredDiscussions = selectedCategory === 'all' 
    ? discussions 
    : discussions.filter(d => d.category === selectedCategory)

  const sortedDiscussions = [...filteredDiscussions].sort((a, b) => {
    if (sortBy === 'recent') return 0 // Already sorted by recent activity
    if (sortBy === 'popular') return b.views - a.views
    if (sortBy === 'replies') return b.replies - a.replies
    return 0
  })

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
              <Link href={`/${userType}/dashboard`} className="text-gray-600 hover:text-primary-600">Dashboard</Link>
              <div className="w-8 h-8 bg-primary-600 rounded-full"></div>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Community Forum</h1>
            <p className="text-gray-600 mt-2">Connect, share experiences, and get answers from experts</p>
          </div>
          <Link href="/forum/new" className="btn-primary flex items-center">
            <PlusIcon className="h-5 w-5 mr-2" />
            New Discussion
          </Link>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Categories */}
            <div className="card mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-primary-100 text-primary-800'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span className="text-sm text-gray-500">{category.count}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Forum Guidelines */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Forum Guidelines</h3>
              <div className="text-sm text-gray-600 space-y-2">
                <p>• Be respectful and supportive</p>
                <p>• Share experiences, not medical advice</p>
                <p>• Protect your privacy</p>
                <p>• Report inappropriate content</p>
                <p>• Verify information with healthcare providers</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filters and Sort */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  {filteredDiscussions.length} discussions
                </span>
                {selectedCategory !== 'all' && (
                  <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                    {categories.find(c => c.id === selectedCategory)?.name}
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-sm border border-gray-300 rounded-md px-3 py-1 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="recent">Most Recent</option>
                  <option value="popular">Most Popular</option>
                  <option value="replies">Most Replies</option>
                </select>
              </div>
            </div>

            {/* Discussions List */}
            <div className="space-y-4">
              {sortedDiscussions.map((discussion) => (
                <div key={discussion.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <UserIcon className="h-6 w-6 text-gray-400" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <Link href={`/forum/discussion/${discussion.id}`} className="text-lg font-semibold text-gray-900 hover:text-primary-600">
                            {discussion.title}
                          </Link>
                          {discussion.isAnswered && (
                            <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              Answered
                            </span>
                          )}
                          <div className="flex items-center mt-2 text-sm text-gray-500">
                            <span className="font-medium">{discussion.author}</span>
                            <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                              discussion.authorType === 'researcher' 
                                ? 'bg-blue-100 text-blue-800' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {discussion.authorType === 'researcher' ? 'Researcher' : 'Patient'}
                            </span>
                            <span className="mx-2">•</span>
                            <ClockIcon className="h-4 w-4 mr-1" />
                            {discussion.lastActivity}
                          </div>
                          <p className="text-gray-600 mt-2 text-sm line-clamp-2">
                            {discussion.preview}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <ChatBubbleLeftRightIcon className="h-4 w-4 mr-1" />
                            {discussion.replies} replies
                          </div>
                          <div className="flex items-center">
                            <EyeIcon className="h-4 w-4 mr-1" />
                            {discussion.views} views
                          </div>
                          {discussion.expertReplies > 0 && (
                            <div className="flex items-center text-blue-600">
                              <UserIcon className="h-4 w-4 mr-1" />
                              {discussion.expertReplies} expert replies
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="text-gray-400 hover:text-red-500">
                            <HeartIcon className="h-5 w-5" />
                          </button>
                          <Link href={`/forum/discussion/${discussion.id}`} className="btn-secondary text-sm">
                            View Discussion
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <button className="btn-secondary">
                Load More Discussions
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}