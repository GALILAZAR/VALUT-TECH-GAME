import Stats from './Stats';
import GameControls from './GameControls';
import Leaderboard from './Leaderboard';

const Sidebar = ({ game }) => {
  const {
    moves,
    time,
    formatTime,
    rating,
    pairsFound,
    totalPairs,
    gameStatus,
    revealsLeft,
    showMoveLimit,
    moveLimit,
    difficulty,
    restartGame,
    revealPair,
    pauseGame,
    resumeGame,
    toggleMoveLimit,
  } = game;

  return (
    <aside className="sidebar" role="complementary" aria-label="Game information">
      {}
      <div className="sidebar__header">
        <h1 className="sidebar__title">
          <span className="sidebar__title-vault">VAULT-TEC</span>
          <span className="sidebar__title-memory">MEMORY</span>
        </h1>
        <p className="sidebar__desc">
          Pip-Boy Training — Find all Tech Pairs
        </p>
      </div>

      {}
      <Stats
        moves={moves}
        time={time}
        formatTime={formatTime}
        rating={rating}
        pairsFound={pairsFound}
        totalPairs={totalPairs}
      />

      {}
      <GameControls
        gameStatus={gameStatus}
        revealsLeft={revealsLeft}
        showMoveLimit={showMoveLimit}
        moveLimit={moveLimit}
        onRestart={() => restartGame()}
        onRevealPair={revealPair}
        onPause={pauseGame}
        onResume={resumeGame}
        onToggleMoveLimit={toggleMoveLimit}
      />

      {}
      <div className="sidebar__tip" role="note">
        <span className="sidebar__tip-icon">💡</span>
        <p className="sidebar__tip-text">
          Try to remember positions — the Pip-Boy rewards patience.
        </p>
      </div>

      {}
      <Leaderboard difficulty={difficulty} />
    </aside>
  );
};

export default Sidebar;
