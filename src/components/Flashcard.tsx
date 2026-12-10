import type { Flashcard as FlashcardType } from "../types/flashcard";
import './Flashcard.css';

interface FlashcardProps {
    card: FlashcardType;
    isFlipped: boolean;
    onFlip:() => void;
}

export function Flashcard({ card, isFlipped, onFlip }: FlashcardProps){
    const getCategoryBadgeClass = (category: FlashcardType['category']): string => {
        switch (category) {
            case 'JavaScript':
                return 'bg-warning text-dark';
            case 'React':
                return 'bg-info text-dark';
            case 'TypeScript':
                return 'bg-primary'
        }
    };


// Allow flipping the card with Enter or Space for keyboard accessibility
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onFlip();
    }
  };

  return (
    <div
      className={`card shadow-sm flashcard-container ${
        isFlipped ? 'border-success bg-light' : 'border-secondary-subtle'
      }`}
      onClick={onFlip}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
    >
      {/* Card Header: Category & Current Side */}
      <div className="card-header bg-transparent d-flex justify-content-between align-items-center py-3">
        <span className={`badge ${getCategoryBadgeClass(card.category)}`}>
          {card.category}
        </span>
        <span
          className={`badge ${
            isFlipped ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'
          }`}
        >
          {isFlipped ? 'Answer' : 'Question'}
        </span>
      </div>

      {/* Card Body: Question or Answer Text */}
      <div className="card-body d-flex align-items-center justify-content-center text-center p-4">
        {isFlipped ? (
          <p className="card-text fs-5 mb-0 text-dark">{card.answer}</p>
        ) : (
          <h2 className="card-title h4 mb-0 fw-semibold">{card.question}</h2>
        )}
      </div>

      {/* Card Footer: Interaction Hint */}
      <div className="card-footer bg-transparent text-center text-muted small py-2">
        {isFlipped ? 'Click card to see question' : 'Click card to reveal answer'}
      </div>
    </div>
  );
}