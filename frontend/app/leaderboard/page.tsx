'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface LeaderboardEntry {
  rank: number
  username: string
  score: number
  created_at: string
}

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/leaderboard?limit=100')

      if (!response.ok) {
        throw new Error('Failed to fetch leaderboard')
      }

      const data = await response.json()
      setLeaderboard(data)
      setError('')
    } catch (err) {
      console.error('Failed to fetch leaderboard:', err)
      setError('Failed to load leaderboard. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return `#${rank}`
  }

  const getRankStyle = (rank: number) => {
    if (rank === 1) return 'text-yellow-500'
    if (rank === 2) return 'text-gray-400'
    if (rank === 3) return 'text-orange-400'
    return ''
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 to-sky-600 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 text-center">
            <h1 className="text-4xl font-bold text-white mb-2" style={{ textShadow: '2px 2px 0 #000' }}>
              🏆 Leaderboard
            </h1>
            <p className="text-white/90">Top players and their high scores</p>
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-4 p-4 bg-gray-50 border-b">
            <button
              onClick={() => router.push('/')}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all"
            >
              🏠 Home
            </button>
            <button
              onClick={() => router.push('/game')}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all"
            >
              🎮 Play Game
            </button>
          </div>

          {/* Error message */}
          {error && (
            <div className="p-4 bg-red-50 border-b">
              <p className="text-red-600 text-center">{error}</p>
              <button
                onClick={fetchLeaderboard}
                className="mt-2 w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
              >
                🔄 Retry
              </button>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-sky-500 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Loading leaderboard...</p>
            </div>
          )}

          {/* Leaderboard content */}
          {!loading && !error && leaderboard.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-6xl mb-4">🐦</p>
              <p className="text-gray-600 text-lg">No scores yet!</p>
              <p className="text-gray-500">Be the first to play and set a score.</p>
            </div>
          )}

          {!loading && !error && leaderboard.length > 0 && (
            <div className="p-4">
              {/* Table header */}
              <div className="grid grid-cols-12 gap-2 px-4 py-2 bg-gray-100 rounded-lg font-bold text-gray-700 text-sm">
                <div className="col-span-2 text-center">Rank</div>
                <div className="col-span-6">Player</div>
                <div className="col-span-2 text-center">Score</div>
                <div className="col-span-2 text-center">Date</div>
              </div>

              {/* Table rows */}
              <div className="mt-2 space-y-1">
                {leaderboard.map((entry) => (
                  <div
                    key={`${entry.rank}-${entry.created_at}`}
                    className="grid grid-cols-12 gap-2 px-4 py-3 bg-white hover:bg-sky-50 rounded-lg transition-colors border border-gray-200"
                  >
                    <div className={`col-span-2 text-center font-bold ${getRankStyle(entry.rank)}`}>
                      {getRankIcon(entry.rank)}
                    </div>
                    <div className="col-span-6 font-medium text-gray-800 truncate">
                      {entry.username}
                    </div>
                    <div className="col-span-2 text-center font-bold text-sky-600">
                      {entry.score}
                    </div>
                    <div className="col-span-2 text-center text-xs text-gray-500">
                      {formatDate(entry.created_at)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          {leaderboard.length > 0 && (
            <div className="p-4 bg-gray-50 border-t text-center">
              <p className="text-gray-600 text-sm">
                Showing top {leaderboard.length} {leaderboard.length === 1 ? 'player' : 'players'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}