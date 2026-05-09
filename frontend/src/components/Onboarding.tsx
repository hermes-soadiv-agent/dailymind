import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from './ui/button'
import { Sparkles, Heart, Moon } from 'lucide-react'

interface OnboardingSlide {
  id: number
  icon: React.ReactNode
  title: string
  description: string
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    icon: <Sparkles className="w-16 h-16 text-accent" />,
    title: 'Welcome to DailyMind',
    description: 'Your personal space for mindful reflection and growth.',
  },
  {
    id: 2,
    icon: <Heart className="w-16 h-16 text-accent" />,
    title: 'One Question Daily',
    description: 'Receive a thoughtful question each day to guide your reflection practice.',
  },
  {
    id: 3,
    icon: <Moon className="w-16 h-16 text-accent" />,
    title: 'Track Your Journey',
    description: 'Watch your mood patterns evolve and celebrate your streaks.',
  },
]

interface OnboardingProps {
  onComplete: () => void
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = React.useState(0)

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      onComplete()
      navigate('/')
    }
  }

  const handleSkip = () => {
    onComplete()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-accent' : 'bg-accent-light'
              }`}
              animate={{ scale: index === currentSlide ? 1.2 : 1 }}
            />
          ))}
        </div>

        {/* Slide content */}
        <div className="relative overflow-hidden">
          {slides.map((slide, index) => (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{
                opacity: index === currentSlide ? 1 : 0,
                x: index === currentSlide ? 0 : index < currentSlide ? -100 : 100,
              }}
              transition={{ duration: 0.3 }}
              className="text-center"
              style={{ display: index === currentSlide ? 'block' : 'none' }}
            >
              <div className="mb-8 flex justify-center">{slide.icon}</div>
              <h1 className="font-heading text-3xl font-semibold mb-4">
                {slide.title}
              </h1>
              <p className="text-text-secondary text-lg">{slide.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-12 flex flex-col gap-4">
          <Button onClick={handleNext} size="lg" className="w-full">
            {currentSlide < slides.length - 1 ? 'Next' : "Let's Begin"}
          </Button>
          {currentSlide < slides.length - 1 && (
            <button
              onClick={handleSkip}
              className="text-text-secondary hover:text-text transition-colors"
            >
              Skip intro
            </button>
          )}
        </div>
      </div>
    </div>
  )
}