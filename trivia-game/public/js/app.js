// App entry point — connects game state, UI, and board modules

import {
  initGame, getState, rollDie, movePlayer, getQuestion, getFinalQuestion,
  submitAnswer, checkWinCondition, nextTurn, getCurrentPlayer, getCategoryById
} from './game-state.js';

import {
  showScreen, hideOverlay, initSetupScreen, renderScoreboard, updateTurnInfo,
  animateDieRoll, resetDie, setRollButtonEnabled, setActionMessage,
  renderQuestion, highlightAnswers, showResult, showWinner, initWinnerScreen
} from './ui.js';

import {
  initBoard, renderPlayerTokens, animateTokenMove, getSpaceCategory
} from './board.js';

// ============ INITIALIZATION ============

document.addEventListener('DOMContentLoaded', () => {
  // Title screen
  document.getElementById('btn-start').addEventListener('click', () => {
    showScreen('screen-setup');
  });

  // Setup screen
  initSetupScreen(startGame);

  // Winner screen
  initWinnerScreen(() => {
    showScreen('screen-setup');
  });

  // Roll die button
  document.getElementById('btn-roll').addEventListener('click', handleRoll);

  // Show title
  showScreen('screen-title');
});

// ============ GAME FLOW ============

function startGame(playerNames) {
  const state = initGame(playerNames);
  showScreen('screen-board');
  initBoard();

  // Initial render
  renderScoreboard(state.players, state.currentPlayerIndex);
  renderPlayerTokens(state.players, state.currentPlayerIndex);
  updateTurnInfo(state.players[state.currentPlayerIndex]);
  resetDie();
  setActionMessage('Roll the die to begin your turn!');
}

function handleRoll() {
  const roll = rollDie();
  const state = getState();

  setRollButtonEnabled(false);
  setActionMessage(`Rolling...`);

  animateDieRoll(roll, () => {
    const player = state.players[state.currentPlayerIndex];
    const fromPos = player.position;

    const moveResult = movePlayer(roll);
    const updatedState = getState();
    const updatedPlayer = updatedState.players[updatedState.currentPlayerIndex];

    setActionMessage(`Moving ${roll} spaces...`);

    animateTokenMove(
      updatedState.currentPlayerIndex,
      fromPos,
      moveResult.position,
      updatedState.players,
      updatedState.currentPlayerIndex,
      () => {
        // Player has landed — get question
        const space = moveResult.boardSpace;
        const cat = getCategoryById(space.categoryId);

        setActionMessage(`Landed on ${cat.label}!`);

        // Check if this is a final question scenario
        const allWedges = Object.values(updatedPlayer.wedges).every(v => v);
        let question;
        if (allWedges) {
          question = getFinalQuestion();
          setActionMessage('Final question! Answer to win!');
        } else {
          question = getQuestion(space.categoryId);
        }

        setTimeout(() => {
          showQuestionScreen(question);
        }, 800);
      }
    );
  });
}

function showQuestionScreen(question) {
  renderQuestion(question, (selectedIndex) => {
    handleAnswer(selectedIndex, question);
  });
}

function handleAnswer(selectedIndex, question) {
  // Highlight correct/incorrect
  highlightAnswers(selectedIndex, question.correctIndex);

  // Wait a moment for visual feedback, then process
  setTimeout(() => {
    const result = submitAnswer(selectedIndex);
    const state = getState();

    // Check for winner
    if (result.isWinner) {
      const winner = checkWinCondition();
      setTimeout(() => {
        hideOverlay('screen-question');
        showWinner(winner);
      }, 500);
      return;
    }

    // Show result overlay
    hideOverlay('screen-question');

    showResult(
      result.isCorrect,
      result.correctAnswer,
      result.funFact,
      result.wedgeEarned,
      result.category,
      () => {
        if (result.isCorrect) {
          // Same player rolls again
          const state = getState();
          renderScoreboard(state.players, state.currentPlayerIndex);
          renderPlayerTokens(state.players, state.currentPlayerIndex);
          updateTurnInfo(state.players[state.currentPlayerIndex]);
          resetDie();
          setActionMessage('Correct! Roll again!');
        } else {
          // Next player
          nextTurn();
          const state = getState();
          renderScoreboard(state.players, state.currentPlayerIndex);
          renderPlayerTokens(state.players, state.currentPlayerIndex);
          updateTurnInfo(state.players[state.currentPlayerIndex]);
          resetDie();
          setActionMessage('Roll the die to begin your turn!');
        }
      }
    );
  }, 1000);
}
