// Game state machine — manages all game logic, turns, scoring, and win conditions
import { CATEGORIES, QUESTIONS } from './questions.js';

// Board layout: 24 spaces in a ring. Every 4th space (0,4,8,12,16,20) is a category HQ.
// The intermediate spaces cycle through the other categories.
const BOARD_SIZE = 24;

// Map each board position to a category
const BOARD_CATEGORIES = buildBoardCategories();

function buildBoardCategories() {
  const catIds = CATEGORIES.map(c => c.id);
  // HQ positions: 0, 4, 8, 12, 16, 20 — one per category
  const board = new Array(BOARD_SIZE);
  for (let spoke = 0; spoke < 6; spoke++) {
    const hqPos = spoke * 4;
    board[hqPos] = { categoryId: catIds[spoke], isHQ: true };
    // Fill the 3 spaces between HQs with a rotating mix of other categories
    for (let offset = 1; offset <= 3; offset++) {
      const pos = hqPos + offset;
      const catIndex = (spoke + offset) % 6;
      board[pos] = { categoryId: catIds[catIndex], isHQ: false };
    }
  }
  return board;
}

// Player token colors
const PLAYER_COLORS = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCB77', '#9B59B6', '#FF8A5C'];
const PLAYER_PLACEHOLDERS = ['Jerry', 'Barney', 'Elaine', 'Andy', 'George', 'Opie'];

let gameState = null;

export function getPlayerColors() {
  return PLAYER_COLORS;
}

export function getPlayerPlaceholders() {
  return PLAYER_PLACEHOLDERS;
}

export function getBoardCategories() {
  return BOARD_CATEGORIES;
}

export function getBoardSize() {
  return BOARD_SIZE;
}

export function getCategoryById(id) {
  return CATEGORIES.find(c => c.id === id);
}

export function initGame(playerNames) {
  const wedges = {};
  CATEGORIES.forEach(c => { wedges[c.id] = false; });

  gameState = {
    phase: 'playing',
    players: playerNames.map((name, i) => ({
      name: name || PLAYER_PLACEHOLDERS[i],
      color: PLAYER_COLORS[i],
      wedges: { ...wedges },
      position: -1, // -1 = center hub (start position)
      score: 0,
    })),
    currentPlayerIndex: 0,
    currentQuestion: null,
    dieRoll: null,
    usedQuestionIds: new Set(),
    needsFinalQuestion: false,
  };
  return getState();
}

export function getState() {
  if (!gameState) return null;
  return { ...gameState };
}

export function rollDie() {
  const roll = Math.floor(Math.random() * 6) + 1;
  gameState.dieRoll = roll;
  return roll;
}

export function movePlayer(spaces) {
  const player = gameState.players[gameState.currentPlayerIndex];
  if (player.position === -1) {
    // Starting from center — move onto the board
    player.position = (spaces - 1) % BOARD_SIZE;
  } else {
    player.position = (player.position + spaces) % BOARD_SIZE;
  }
  gameState.dieRoll = null;

  // Check if player has all wedges and should head to center
  const allWedges = Object.values(player.wedges).every(v => v);
  if (allWedges) {
    gameState.needsFinalQuestion = true;
  }

  return {
    position: player.position,
    boardSpace: BOARD_CATEGORIES[player.position],
  };
}

export function getQuestion(categoryId) {
  // Get unused questions for this category
  let available = QUESTIONS.filter(
    q => q.category === categoryId && !gameState.usedQuestionIds.has(q.id)
  );

  // If all questions in this category have been used, reset that category
  if (available.length === 0) {
    QUESTIONS.filter(q => q.category === categoryId).forEach(q => {
      gameState.usedQuestionIds.delete(q.id);
    });
    available = QUESTIONS.filter(q => q.category === categoryId);
  }

  // Pick a random question
  const question = available[Math.floor(Math.random() * available.length)];
  gameState.usedQuestionIds.add(question.id);
  gameState.currentQuestion = question;
  return question;
}

export function getFinalQuestion() {
  // For the final question, pick from any category the opponents choose
  // For simplicity, pick a random unused question from any category
  let available = QUESTIONS.filter(q => !gameState.usedQuestionIds.has(q.id));
  if (available.length === 0) {
    gameState.usedQuestionIds.clear();
    available = [...QUESTIONS];
  }
  const question = available[Math.floor(Math.random() * available.length)];
  gameState.usedQuestionIds.add(question.id);
  gameState.currentQuestion = question;
  return question;
}

export function submitAnswer(optionIndex) {
  const question = gameState.currentQuestion;
  const isCorrect = optionIndex === question.correctIndex;
  const player = gameState.players[gameState.currentPlayerIndex];

  if (isCorrect) {
    player.score++;
    const space = BOARD_CATEGORIES[player.position];

    // Award wedge if they answered correctly and it's an HQ space (or any space — simplified rule)
    if (!player.wedges[question.category]) {
      player.wedges[question.category] = true;
    }
  }

  gameState.currentQuestion = null;

  // Check for final question scenario
  if (gameState.needsFinalQuestion && isCorrect) {
    const allWedges = Object.values(player.wedges).every(v => v);
    if (allWedges) {
      gameState.phase = 'winner';
      return {
        isCorrect,
        correctAnswer: question.options[question.correctIndex],
        funFact: question.funFact,
        wedgeEarned: true,
        isWinner: true,
        category: question.category,
      };
    }
  }

  gameState.needsFinalQuestion = false;

  return {
    isCorrect,
    correctAnswer: question.options[question.correctIndex],
    funFact: question.funFact,
    wedgeEarned: isCorrect && player.wedges[question.category],
    isWinner: false,
    category: question.category,
  };
}

export function checkWinCondition() {
  const player = gameState.players[gameState.currentPlayerIndex];
  return gameState.phase === 'winner' ? player : null;
}

export function nextTurn() {
  gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
  gameState.dieRoll = null;
  gameState.needsFinalQuestion = false;
}

export function getCurrentPlayer() {
  if (!gameState) return null;
  return gameState.players[gameState.currentPlayerIndex];
}

export function getAllCategories() {
  return CATEGORIES;
}
