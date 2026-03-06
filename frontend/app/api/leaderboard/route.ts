import { NextRequest, NextResponse } from 'next/server'

// Backend API URL from environment or default to internal Docker network
const BACKEND_API_URL = process.env.BACKEND_API_URL || 'http://backend:8000'

export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit') || '100'

    // Forward request to backend
    const response = await fetch(
      `${BACKEND_API_URL}/api/leaderboard?limit=${limit}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Backend error:', response.status, errorText)
      return NextResponse.json(
        { error: 'Failed to fetch leaderboard' },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data, { status: 200 })

  } catch (error) {
    console.error('Error in leaderboard API route:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}