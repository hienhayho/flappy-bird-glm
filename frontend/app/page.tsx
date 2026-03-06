'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [username, setUsername] = useState('')
  const router = useRouter()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (username.trim()) {
      // Store username in localStorage
      localStorage.setItem('flappyBirdUsername', username.trim())
      router.push('/game')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-400 to-sky-600">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-yellow-400 mb-2" style={{ textShadow: '3px 3px 0 #000' }}>
            🐦 Flappy Bird
          </h1>
          <p className="text-gray-600 text-lg">Enter your username to start playing!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              maxLength={50}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-sky-500 transition-colors text-lg text-gray-800"
              autoFocus
            />
            <p className="mt-2 text-sm text-gray-500">Max 50 characters</p>
          </div>

          <button
            type="submit"
            disabled={!username.trim()}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 disabled:hover:scale-100 text-xl shadow-lg"
          >
            🎮 Start Game
          </button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={() => router.push('/leaderboard')}
            className="text-sky-600 hover:text-sky-800 font-medium text-lg transition-colors"
          >
            🏆 View Leaderboard
          </button>
        </div>
      </div>
    </div>
  )
}