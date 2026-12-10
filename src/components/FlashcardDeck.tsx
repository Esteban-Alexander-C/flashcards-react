import { useState } from "react";
import { Flashcard_Data } from "../data/flashcardsData";
import { Flashcard } from "./Flashcard";

export function FlashcardDeck(){
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    //Derived values calculated directly from currentIndex
    const totalCards = Flashcard_Data.length;
    const currentCard = Flashcard_Data[currentIndex];
    const progressPercentage = Math.round(((currentIndex + 1) / totalCards) * 100);
    
    const isFirstCard = currentIndex === 0;
    const isLastCard = currentIndex === totalCards - 1;

    const handleFlip = () => {
        setIsFlipped((prev) => !prev);
    };

    const handlePrevious = () => {
        if(!isFirstCard){
            setCurrentIndex((prev) => prev - 1);
            setIsFlipped(false);
        }
    };

    const handleNext = () => {
        if(!isLastCard){
            setCurrentIndex((prev) => prev + 1);
            setIsFlipped(false);
        }
    };

    return (
        <section aria-label="Flashcard study deck">
      {/* Progress Counter & Percentage */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="text-muted fw-medium">
          Card {currentIndex + 1} of {totalCards}
        </span>
        <span className="text-muted small fw-semibold">{progressPercentage}%</span>
      </div>

      {/* Dynamic Bootstrap Progress Bar */}
      <div
        className="progress mb-4"
        style={{ height: '10px' }}
        role="progressbar"
        aria-label="Deck progress"
        aria-valuenow={progressPercentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-bar bg-primary"
          style={{ width: `${progressPercentage}%`, transition: 'width 0.3s ease' }}
        />
      </div>

      {/* Active Flashcard */}
      <Flashcard card={currentCard} isFlipped={isFlipped} onFlip={handleFlip} />

      {/* Boundary Navigation Controls */}
      <div className="d-flex justify-content-between align-items-center mt-4">
        <button
          type="button"
          className="btn btn-outline-secondary px-4"
          onClick={handlePrevious}
          disabled={isFirstCard}
        >
          &larr; Previous
        </button>

        <button
          type="button"
          className="btn btn-primary px-4"
          onClick={handleNext}
          disabled={isLastCard}
        >
          Next &rarr;
        </button>
      </div>
    </section>
    );
}