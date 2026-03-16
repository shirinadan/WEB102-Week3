import { useState } from "react"
import "./App.css"

const CARDS = [
  {
    id: 1,
    category: "Watering",
    question: "How often should you usually water a typical indoor succulent?",
    answer: "About every 2–3 weeks, letting the soil dry out completely first."
  },
  {
    id: 2,
    category: "Light",
    question: "What does 'bright indirect light' mean for houseplants?",
    answer: "Lots of light but not direct sun on the leaves, like near a bright window with a sheer curtain."
  },
  {
    id: 3,
    category: "General",
    question: "What is the name of the process plants use to make their own food?",
    answer: "Photosynthesis."
  },
  {
    id: 4,
    category: "Watering",
    question: "What does it usually mean if a plant’s leaves are yellowing from overwatering?",
    answer: "The roots are staying too wet and may start to rot."
  },
  {
    id: 5,
    category: "General",
    question: "Which plant is often called a 'snake plant'?",
    answer: "Sansevieria (also known as Dracaena trifasciata)."
  },
  {
    id: 6,
    category: "Watering",
    question: "What simple tool can you use to check if the soil is dry?",
    answer: "Your finger—stick it 1–2 inches into the soil to feel for moisture."
  },
  {
    id: 7,
    category: "Watering",
    question: "Why do many houseplants like pots with drainage holes?",
    answer: "So extra water can escape and the roots don’t sit in water."
  },
  {
    id: 8,
    category: "Light",
    question: "What should you do if your plant is leaning toward a window?",
    answer: "Rotate the pot regularly so all sides get light."
  },
  {
    id: 9,
    category: "General",
    question: "What is a good sign that a plant might need repotting?",
    answer: "Roots are growing out of the drainage holes or circling the pot tightly."
  },
  {
    id: 10,
    category: "General",
    question: "What is a common reason for brown, crispy leaf tips?",
    answer: "Low humidity or underwatering (especially on tropical plants)."
  }
]

function normalize(str) {
  return str.toLowerCase().trim()
}

function shuffleArray(array) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function App() {
  // cards in state so we can shuffle them
  const [cards, setCards] = useState(CARDS)

  // 0 = start slide, 1..cards.length = cards
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [guess, setGuess] = useState("")
  const [isCorrect, setIsCorrect] = useState(null) // null | true | false

  const isStartSlide = currentIndex === 0
  const cardIndex = currentIndex - 1 // index into cards array
  const currentCard = !isStartSlide ? cards[cardIndex] : null

  const atStart = currentIndex === 0
  const atEnd = currentIndex === cards.length

  const handleCardClick = () => {
    if (isStartSlide) return
    setIsFlipped((prev) => !prev)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isStartSlide || !currentCard) return

    const target = normalize(currentCard.answer)
    const input = normalize(guess)

    const correct = target === input || target.includes(input)

    setIsCorrect(correct)
    setIsFlipped(true)
  }

  const handleNextClick = () => {
    if (atEnd) return
    setCurrentIndex((prev) => prev + 1)
    setIsFlipped(false)
    setGuess("")
    setIsCorrect(null)
  }

  const handlePrevClick = () => {
    if (atStart) return
    setCurrentIndex((prev) => prev - 1)
    setIsFlipped(false)
    setGuess("")
    setIsCorrect(null)
  }

  const handleShuffle = () => {
    const shuffled = shuffleArray(cards)
    setCards(shuffled)
    // go back to start slide after shuffle
    setCurrentIndex(0)
    setIsFlipped(false)
    setGuess("")
    setIsCorrect(null)
  }

  const displayCardNumber = isStartSlide ? 0 : cardIndex + 1

  return (
    <div className="app">
      <header className="header">
        <h1>The Ultimate Plant Parent!</h1>
        <h4>
          How good of a plant parent are you? Test all of your planty knowledge here!
        </h4>
        <h5>Number of cards: {cards.length}</h5>
        {isStartSlide ? (
          <h5>Welcome! Press Next to begin.</h5>
        ) : (
          <h5>
            Card {displayCardNumber} of {cards.length}
          </h5>
        )}
      </header>

      <main className="main">
        {/* Flashcard / Start slide */}
        <div className="flashcard" onClick={handleCardClick}>
          <div className={`flip-card-inner ${isFlipped ? "flipped" : ""}`}>
            {/* FRONT */}
            <div
              className={`flip-card-front ${
                isStartSlide
                  ? "start-card"
                  : currentCard?.category.toLowerCase()
              }`}
            >
              {isStartSlide ? (
                <>
                  <p className="flashcard-text">Start!</p>
                  <p className="hint">
                    Click Next to see your first plant question. Type your guess
                    below for each card, submit to check your answer, and click
                    the card to flip.
                  </p>
                </>
              ) : (
                <>
                  <p className="flashcard-text">{currentCard.question}</p>
                  <p className="hint">
                    Type your guess below and submit. Click the card to flip.
                  </p>
                </>
              )}
            </div>

            {/* BACK */}
            <div className="flip-card-back">
              {isStartSlide ? (
                <>
                  <p className="flashcard-text">
                    Ready? Use Next and Previous to move through the deck.
                  </p>
                  <p className="hint">
                    You can always come back to this screen with the Previous
                    button.
                  </p>
                </>
              ) : (
                <>
                  <p className="flashcard-text">{currentCard.answer}</p>
                  <p className="hint">
                    Click the card again to go back to the question.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Guess form */}
        <form className="guess-form" onSubmit={handleSubmit}>
          <label htmlFor="guess-input" className="guess-label">
            Your guess:
          </label>
          <input
            id="guess-input"
            className="guess-input"
            type="text"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder={
              isStartSlide
                ? "Press Next to start answering questions..."
                : "Type your answer here..."
            }
            disabled={isStartSlide}
          />
          <button
            type="submit"
            className="submit-button"
            disabled={isStartSlide}
          >
            Submit Guess
          </button>
        </form>

        {/* Feedback */}
        {!isStartSlide && isCorrect === true && (
          <p className="feedback correct">Correct!</p>
        )}
        {!isStartSlide && isCorrect === false && (
          <p className="feedback incorrect">
            Not quite—check the answer and try the next card.
          </p>
        )}

        {/* Navigation + Shuffle */}
        <div className="nav-buttons">
          <button
            type="button"
            className="nav-button"
            onClick={handlePrevClick}
            disabled={atStart}
          >
            Previous
          </button>
          <button
            type="button"
            className="nav-button"
            onClick={handleNextClick}
            disabled={atEnd}
          >
            Next
          </button>
          <button
            type="button"
            className="nav-button"
            onClick={handleShuffle}
          >
            Shuffle Cards
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
