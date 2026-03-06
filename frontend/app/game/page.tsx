'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

type GameState = 'start' | 'playing' | 'gameover'

interface Bird {
  x: number
  y: number
  velocity: number
  width: number
  height: number
  frame: number
  frameCount: number
}

interface Pipe {
  x: number
  gapY: number
  gapHeight: number
  width: number
  passed: boolean
}

export default function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<GameState>('start')
  const [score, setScore] = useState(0)
  const [username, setUsername] = useState('')
  const [savingScore, setSavingScore] = useState(false)
  const router = useRouter()

  // Game constants - adjusted for easier gameplay
  const GRAVITY = 0.25        // Reduced from 0.5 (slower fall)
  const JUMP_STRENGTH = -5    // Reduced from -9 (smaller, more controlled jumps)
  const PIPE_SPEED = 2        // Reduced from 3 (slower pipes)
  const PIPE_GAP = 180        // Increased from 150 (larger gap to pass through)
  const PIPE_SPACING = 250    // Increased from 200 (more time between pipes)
  const PIPE_WIDTH = 52
  const BIRD_WIDTH = 34
  const BIRD_HEIGHT = 24
  const GROUND_HEIGHT = 112

  // Audio refs
  const flapSound = useRef<HTMLAudioElement | null>(null)
  const scoreSound = useRef<HTMLAudioElement | null>(null)
  const hitSound = useRef<HTMLAudioElement | null>(null)
  const dieSound = useRef<HTMLAudioElement | null>(null)

  // Game state refs
  const birdRef = useRef<Bird>({
    x: 50,
    y: 200,
    velocity: 0,
    width: BIRD_WIDTH,
    height: BIRD_HEIGHT,
    frame: 0,
    frameCount: 0
  })
  const pipesRef = useRef<Pipe[]>([])
  const scoreRef = useRef(0)
  const animationFrameRef = useRef<number>()
  const groundOffsetRef = useRef(0)

  // Image refs
  const imagesRef = useRef<{
    birdDown: HTMLImageElement | null
    birdMid: HTMLImageElement | null
    birdUp: HTMLImageElement | null
    background: HTMLImageElement | null
    ground: HTMLImageElement | null
    pipe: HTMLImageElement | null
    message: HTMLImageElement | null
    gameOver: HTMLImageElement | null
  }>({
    birdDown: null,
    birdMid: null,
    birdUp: null,
    background: null,
    ground: null,
    pipe: null,
    message: null,
    gameOver: null
  })

  const allImagesLoaded = useCallback(() => {
    const img = imagesRef.current
    return img.birdDown && img.birdMid && img.birdUp && 
           img.background && img.ground && img.pipe && 
           img.message && img.gameOver
  }, [])

  useEffect(() => {
    // Get username from localStorage
    const storedUsername = localStorage.getItem('flappyBirdUsername')
    if (!storedUsername) {
      router.push('/')
      return
    }
    setUsername(storedUsername)

    // Load images
    const loadImage = (src: string): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = reject
        img.src = src
      })
    }

    const loadAllImages = async () => {
      try {
        imagesRef.current = {
          birdDown: await loadImage('/sprites/yellowbird-downflap.png'),
          birdMid: await loadImage('/sprites/yellowbird-midflap.png'),
          birdUp: await loadImage('/sprites/yellowbird-upflap.png'),
          background: await loadImage('/sprites/background-day.png'),
          ground: await loadImage('/sprites/base.png'),
          pipe: await loadImage('/sprites/pipe-green.png'),
          message: await loadImage('/sprites/message.png'),
          gameOver: await loadImage('/sprites/gameover.png'),
        }
      } catch (error) {
        console.error('Error loading images:', error)
      }
    }

    // Load audio
    const loadAudio = (src: string): HTMLAudioElement => {
      const audio = new Audio(src)
      audio.preload = 'auto'
      return audio
    }

    flapSound.current = loadAudio('/audio/wing.ogg')
    scoreSound.current = loadAudio('/audio/point.ogg')
    hitSound.current = loadAudio('/audio/hit.ogg')
    dieSound.current = loadAudio('/audio/die.ogg')

    loadAllImages()

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [router])

  const resetGame = useCallback(() => {
    birdRef.current = {
      x: 50,
      y: 200,
      velocity: 0,
      width: BIRD_WIDTH,
      height: BIRD_HEIGHT,
      frame: 0,
      frameCount: 0
    }
    pipesRef.current = []
    scoreRef.current = 0
    setScore(0)
    console.log('Game reset, score:', scoreRef.current)
  }, [])

  const jump = useCallback(() => {
    if (gameState === 'playing') {
      birdRef.current.velocity = JUMP_STRENGTH
      birdRef.current.frame = 0
      flapSound.current?.play().catch(() => {})
      console.log('Jump triggered, bird velocity:', birdRef.current.velocity, 'gameState:', gameState)
    }
  }, [gameState])

  const checkCollision = useCallback((bird: Bird, pipe: Pipe, canvasHeight: number) => {
    // Bird boundaries
    const birdLeft = bird.x
    const birdRight = bird.x + bird.width
    const birdTop = bird.y
    const birdBottom = bird.y + bird.height

    // Pipe boundaries
    const pipeLeft = pipe.x
    const pipeRight = pipe.x + pipe.width

    // Check if bird is within pipe x range
    if (birdRight > pipeLeft && birdLeft < pipeRight) {
      // Check top pipe collision
      if (birdTop < pipe.gapY) {
        return true
      }
      // Check bottom pipe collision
      if (birdBottom > pipe.gapY + pipe.gapHeight) {
        return true
      }
    }

    return false
  }, [])

  const update = useCallback(() => {
    const bird = birdRef.current
    const canvas = canvasRef.current
    if (!canvas) return

    // Only update game physics when playing
    if (gameState !== 'playing') {
      return
    }

    // Update bird velocity and position
    bird.velocity += GRAVITY
    bird.y += bird.velocity

    // Update bird frame for animation
    bird.frameCount++
    if (bird.frameCount > 5) {
      bird.frame = (bird.frame + 1) % 3
      bird.frameCount = 0
    }

    // Generate new pipes
    if (pipesRef.current.length === 0 ||
        pipesRef.current[pipesRef.current.length - 1].x < canvas.width - PIPE_SPACING) {
      const minGapY = 50
      const maxGapY = canvas.height - GROUND_HEIGHT - PIPE_GAP - 50
      const gapY = Math.random() * (maxGapY - minGapY) + minGapY

      const newPipe = {
        x: canvas.width,
        gapY,
        gapHeight: PIPE_GAP,
        width: PIPE_WIDTH,
        passed: false
      }
      pipesRef.current.push(newPipe)
      console.log('New pipe generated at x:', newPipe.x, 'Total pipes:', pipesRef.current.length)
    }

    // Update pipes
    for (let i = pipesRef.current.length - 1; i >= 0; i--) {
      pipesRef.current[i].x -= PIPE_SPEED

      // Check collision
      if (checkCollision(bird, pipesRef.current[i], canvas.height)) {
        hitSound.current?.play().catch(() => {})
        setTimeout(() => {
          dieSound.current?.play().catch(() => {})
        }, 300)
        setGameState('gameover')
        return
      }

      // Check for score - when bird passes the pipe
      // Bird's left edge (bird.x) passes pipe's right edge (pipe.x + pipe.width)
      const pipeRightEdge = pipesRef.current[i].x + pipesRef.current[i].width
      if (!pipesRef.current[i].passed && pipeRightEdge < bird.x) {
        pipesRef.current[i].passed = true
        scoreRef.current++
        // Use scoreRef.current directly for immediate update
        setScore(scoreRef.current)
        scoreSound.current?.play().catch(() => {})
        console.log('Score updated:', scoreRef.current, 'Pipe right edge:', pipeRightEdge, 'Bird x:', bird.x)
      }

      // Remove off-screen pipes
      if (pipesRef.current[i].x + pipesRef.current[i].width < 0) {
        pipesRef.current.splice(i, 1)
      }
    }

    // Check ground and ceiling collision
    if (bird.y + bird.height > canvas.height - GROUND_HEIGHT || bird.y < 0) {
      hitSound.current?.play().catch(() => {})
      setTimeout(() => {
        dieSound.current?.play().catch(() => {})
      }, 300)
      setGameState('gameover')
      return
    }

    // Update ground offset
    groundOffsetRef.current = (groundOffsetRef.current + PIPE_SPEED) % 24
  }, [gameState, checkCollision])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const img = imagesRef.current
    if (!allImagesLoaded()) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw background
    ctx.drawImage(img.background!, 0, 0, canvas.width, canvas.height)

    // Draw pipes
    pipesRef.current.forEach(pipe => {
      // Top pipe
      ctx.drawImage(
        img.pipe!,
        pipe.x,
        pipe.gapY - img.pipe!.height,
        pipe.width,
        img.pipe!.height
      )

      // Bottom pipe
      ctx.drawImage(
        img.pipe!,
        pipe.x,
        pipe.gapY + pipe.gapHeight,
        pipe.width,
        img.pipe!.height
      )
    })

    // Draw ground
    const groundY = canvas.height - GROUND_HEIGHT
    ctx.drawImage(img.ground!, -groundOffsetRef.current, groundY, canvas.width, GROUND_HEIGHT)
    ctx.drawImage(img.ground!, -groundOffsetRef.current + canvas.width, groundY, canvas.width, GROUND_HEIGHT)

    // Draw bird
    const bird = birdRef.current
    let birdImage = img.birdMid
    if (bird.frame === 0) birdImage = img.birdUp
    else if (bird.frame === 1) birdImage = img.birdMid
    else birdImage = img.birdDown

    ctx.drawImage(birdImage!, bird.x, bird.y, bird.width, bird.height)

    // Draw score during game - use scoreRef.current for immediate updates
    if (gameState === 'playing') {
      const currentScore = scoreRef.current
      ctx.fillStyle = 'white'
      ctx.strokeStyle = 'black'
      ctx.lineWidth = 3
      ctx.font = 'bold 48px Arial'
      ctx.textAlign = 'center'
      ctx.strokeText(currentScore.toString(), canvas.width / 2, 60)
      ctx.fillText(currentScore.toString(), canvas.width / 2, 60)

      // Debug info
      ctx.fillStyle = 'yellow'
      ctx.strokeStyle = 'black'
      ctx.lineWidth = 1
      ctx.font = '10px Arial'
      ctx.textAlign = 'left'
      const debugInfo = `Bird x:${Math.round(bird.x)} y:${Math.round(bird.y)} Pipes:${pipesRef.current.length} Score:${currentScore}`
      ctx.strokeText(debugInfo, 5, 15)
      ctx.fillText(debugInfo, 5, 15)

      // Show pipe positions
      if (pipesRef.current.length > 0) {
        const firstPipe = pipesRef.current[0]
        const pipeInfo = `Pipe x:${Math.round(firstPipe.x)} width:${firstPipe.width} passed:${firstPipe.passed}`
        ctx.strokeText(pipeInfo, 5, 28)
        ctx.fillText(pipeInfo, 5, 28)
      }
    }
  }, [gameState, allImagesLoaded])

  const gameLoop = useCallback(() => {
    update()
    draw()
    animationFrameRef.current = requestAnimationFrame(gameLoop)
  }, [gameState, update, draw])

  useEffect(() => {
    gameLoop()
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [gameLoop])

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        if (gameState === 'start') {
          resetGame()
          setGameState('playing')
        } else if (gameState === 'playing') {
          jump()
        } else if (gameState === 'gameover') {
          resetGame()
          setGameState('start')
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [gameState, jump, resetGame])

  // Handle click/tap
  const handleCanvasClick = () => {
    if (gameState === 'start') {
      resetGame()
      setGameState('playing')
    } else if (gameState === 'playing') {
      jump()
    } else if (gameState === 'gameover') {
      resetGame()
      setGameState('start')
    }
  }

  // Save score to backend
  const saveScore = async () => {
    if (score > 0 && !savingScore) {
      setSavingScore(true)
      try {
        const response = await fetch('/api/scores', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username, score }),
        })

        if (!response.ok) {
          throw new Error('Failed to save score')
        }

        router.push('/leaderboard')
      } catch (error) {
        console.error('Failed to save score:', error)
        alert('Failed to save score. Please try again.')
        setSavingScore(false)
      }
    }
  }

  const goToLeaderboard = () => {
    router.push('/leaderboard')
  }

  const goHome = () => {
    router.push('/')
  }

  // Draw start screen overlay
  const drawStartScreen = (ctx: CanvasRenderingContext2D) => {
    const img = imagesRef.current
    if (img.message) {
      const x = (ctx.canvas.width - img.message.width) / 2
      const y = (ctx.canvas.height - img.message.height) / 2 - 50
      ctx.drawImage(img.message, x, y)
    }
  }

  // Draw game over screen
  const drawGameOverScreen = (ctx: CanvasRenderingContext2D) => {
    const img = imagesRef.current
    if (img.gameOver) {
      const x = (ctx.canvas.width - img.gameOver.width) / 2
      const y = (ctx.canvas.height - img.gameOver.height) / 2 - 80
      ctx.drawImage(img.gameOver, x, y)
    }

    // Draw score panel
    const panelX = ctx.canvas.width / 2 - 100
    const panelY = ctx.canvas.height / 2 - 20

    // Score
    ctx.fillStyle = '#DEB887'
    ctx.strokeStyle = '#8B4513'
    ctx.lineWidth = 3
    ctx.fillRect(panelX, panelY, 200, 100)
    ctx.strokeRect(panelX, panelY, 200, 100)

    ctx.fillStyle = '#8B4513'
    ctx.font = 'bold 16px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('Score', ctx.canvas.width / 2, panelY + 30)
    ctx.font = 'bold 32px Arial'
    ctx.fillText(score.toString(), ctx.canvas.width / 2, panelY + 70)

    // Best score hint
    ctx.font = '14px Arial'
    ctx.fillStyle = 'white'
    ctx.strokeStyle = 'black'
    ctx.lineWidth = 2
    ctx.strokeText('Tap to restart', ctx.canvas.width / 2, ctx.canvas.height - 160)
    ctx.fillText('Tap to restart', ctx.canvas.width / 2, ctx.canvas.height - 160)
  }

  // Custom draw function for overlays
  useEffect(() => {
    if (gameState !== 'playing' && canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      if (ctx) {
        draw()
        if (gameState === 'start') {
          drawStartScreen(ctx)
        } else if (gameState === 'gameover') {
          drawGameOverScreen(ctx)
        }
      }
    }
  }, [gameState, draw])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-sky-400 p-4">
      <div className="mb-4 flex gap-4">
        <button
          onClick={goHome}
          className="bg-white hover:bg-gray-100 text-gray-800 font-bold py-2 px-4 rounded-lg shadow-md transition-colors"
        >
          🏠 Home
        </button>
        <button
          onClick={goToLeaderboard}
          className="bg-white hover:bg-gray-100 text-gray-800 font-bold py-2 px-4 rounded-lg shadow-md transition-colors"
        >
          🏆 Leaderboard
        </button>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={320}
          height={480}
          onClick={handleCanvasClick}
          className="rounded-lg shadow-2xl cursor-pointer border-4 border-white"
        />
        
        {gameState === 'gameover' && score > 0 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            <button
              onClick={saveScore}
              disabled={savingScore}
              className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-colors"
            >
              {savingScore ? 'Saving...' : '💾 Save Score'}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 text-white text-center">
        <p className="text-lg font-semibold">Playing as: {username}</p>
        <p className="text-sm opacity-80">Press SPACE or click to flap</p>
      </div>
    </div>
  )
}