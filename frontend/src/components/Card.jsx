import { memo } from 'react';

const Card = memo(({ card, isFlipped, isMatched, onClick, disabled }) => {
  const handleClick = () => {
    if (disabled || isFlipped || isMatched) return;
    onClick(card.id);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={`card ${isFlipped ? 'card--flipped' : ''} ${
        isMatched ? 'card--matched' : ''
      }`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={disabled || isMatched ? -1 : 0}
      aria-label={
        isFlipped || isMatched ? `Card: ${card.name}` : 'Hidden card'
      }
      aria-pressed={isFlipped || isMatched}
      id={`card-${card.id}`}
    >
      <div className="card__inner">
        {}
        <div className="card__face card__back">
          <div className="card__back-content">
            <span className="card__vt-logo">VT</span>
          </div>
        </div>

        {}
        <div className="card__face card__front">
          <div
            className="card__icon"
            dangerouslySetInnerHTML={{ __html: card.icon }}
          />
          <span className="card__name">{card.name}</span>
        </div>
      </div>
    </div>
  );
});

Card.displayName = 'Card';

export default Card;
