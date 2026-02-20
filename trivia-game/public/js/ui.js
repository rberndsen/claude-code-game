// UI module — handles screen transitions, DOM manipulation, events, and animations

import { getPlayerColors, getPlayerPlaceholders, getCategoryById, getAllCategories } from './game-state.js';

// ============ SCREEN MANAGEMENT ============

export function showScreen(screenId) {
  const screen = document.getElementById(screenId);
  if (!screen) return;

  // Overlays just get added on top without hiding the board
  if (screen.classList.contains('overlay')) {
    screen.classList.add('active');
    return;
  }

  // For full screens, hide all screens (including overlays)
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
  });
  screen.classList.add('active');
}

export function hideOverlay(screenId) {
  const screen = document.getElementById(screenId);
  if (screen) screen.classList.remove('active');
}

// ============ SETUP SCREEN ============

let currentPlayerCount = 3;

export function initSetupScreen(onBegin) {
  const countButtons = document.querySelectorAll('.btn-count');
  const playerInputsDiv = document.getElementById('player-inputs');
  const btnBegin = document.getElementById('btn-begin');

  // Player count selection
  countButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      countButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPlayerCount = parseInt(btn.dataset.count);
      renderPlayerInputs(playerInputsDiv, currentPlayerCount);
    });
  });

  // Initial render
  renderPlayerInputs(playerInputsDiv, currentPlayerCount);

  // Begin button
  btnBegin.addEventListener('click', () => {
    const inputs = playerInputsDiv.querySelectorAll('input');
    const names = Array.from(inputs).map(input => input.value.trim());
    onBegin(names);
  });
}

function renderPlayerInputs(container, count) {
  const colors = getPlayerColors();
  const placeholders = getPlayerPlaceholders();
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const row = document.createElement('div');
    row.className = 'player-input-row';
    row.innerHTML = `
      <div class="player-color-dot" style="background: ${colors[i]}"></div>
      <input type="text" placeholder="${placeholders[i]}" maxlength="20" data-player="${i}">
    `;
    container.appendChild(row);
  }
}

// ============ SCOREBOARD ============

export function renderScoreboard(players, currentPlayerIndex) {
  const container = document.getElementById('player-list');
  container.innerHTML = '';

  players.forEach((player, index) => {
    const card = document.createElement('div');
    card.className = `player-card${index === currentPlayerIndex ? ' active-player' : ''}`;

    const wedgePieStyle = buildWedgePieStyle(player.wedges);

    card.innerHTML = `
      <div class="player-token" style="background: ${player.color}">${player.name.charAt(0).toUpperCase()}</div>
      <div class="player-info">
        <div class="player-name">${player.name}</div>
        <div class="player-score-text">${player.score} correct</div>
      </div>
      <div class="wedge-pie" style="background: ${wedgePieStyle}"></div>
    `;
    container.appendChild(card);
  });
}

export function buildWedgePieStyle(wedges) {
  const categories = getAllCategories();
  const segments = [];
  const sliceAngle = 360 / categories.length;

  categories.forEach((cat, i) => {
    const startAngle = i * sliceAngle;
    const endAngle = (i + 1) * sliceAngle;
    const color = wedges[cat.id] ? cat.color : 'rgba(255,255,255,0.08)';
    segments.push(`${color} ${startAngle}deg ${endAngle}deg`);
  });

  return `conic-gradient(${segments.join(', ')})`;
}

// ============ TURN INFO ============

export function updateTurnInfo(player) {
  const nameSpan = document.getElementById('current-player-name');
  nameSpan.textContent = player.name;
  nameSpan.style.color = player.color;
}

// ============ DIE ============

export function animateDieRoll(finalValue, callback) {
  const die = document.getElementById('die');
  const btnRoll = document.getElementById('btn-roll');
  btnRoll.disabled = true;
  die.classList.add('rolling');

  let rolls = 0;
  const maxRolls = 15;
  const interval = setInterval(() => {
    die.textContent = Math.floor(Math.random() * 6) + 1;
    rolls++;
    if (rolls >= maxRolls) {
      clearInterval(interval);
      die.classList.remove('rolling');
      die.textContent = finalValue;
      setTimeout(callback, 300);
    }
  }, 80);
}

export function resetDie() {
  const die = document.getElementById('die');
  const btnRoll = document.getElementById('btn-roll');
  die.textContent = '?';
  btnRoll.disabled = false;
}

export function setRollButtonEnabled(enabled) {
  document.getElementById('btn-roll').disabled = !enabled;
}

// ============ ACTION MESSAGE ============

export function setActionMessage(msg) {
  document.getElementById('action-message').textContent = msg;
}

// ============ QUESTION SCREEN ============

export function renderQuestion(question, onAnswer) {
  const card = document.getElementById('question-card');
  const categoryBar = document.getElementById('question-category-bar');
  const showIcon = document.getElementById('question-show-icon');
  const categoryLabel = document.getElementById('question-category-label');
  const questionText = document.getElementById('question-text');
  const answerGrid = document.getElementById('answer-grid');
  const timerBar = document.getElementById('timer-bar');

  // Theme the card
  card.classList.remove('seinfeld-theme', 'andygriffith-theme');
  card.classList.add(question.show === 'seinfeld' ? 'seinfeld-theme' : 'andygriffith-theme');

  // Category bar
  const cat = getCategoryById(question.category);
  categoryBar.style.background = cat.color;
  showIcon.textContent = question.show === 'seinfeld' ? '☕' : '🎣';
  categoryLabel.textContent = cat.label;

  // Question
  questionText.textContent = question.question;

  // Answers
  answerGrid.innerHTML = '';
  question.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = option;
    btn.addEventListener('click', () => {
      if (btn.classList.contains('disabled')) return;
      // Disable all buttons
      answerGrid.querySelectorAll('.answer-btn').forEach(b => b.classList.add('disabled'));
      onAnswer(index);
    });
    answerGrid.appendChild(btn);
  });

  // Timer
  timerBar.classList.remove('running');
  timerBar.style.width = '100%';
  // Force reflow
  void timerBar.offsetWidth;
  timerBar.classList.add('running');

  showScreen('screen-question');
}

export function highlightAnswers(selectedIndex, correctIndex) {
  const buttons = document.querySelectorAll('#answer-grid .answer-btn');
  buttons.forEach((btn, i) => {
    if (i === correctIndex) {
      btn.classList.add('correct');
    }
    if (i === selectedIndex && selectedIndex !== correctIndex) {
      btn.classList.add('incorrect');
    }
  });
}

// ============ RESULT SCREEN ============

export function showResult(isCorrect, correctAnswer, funFact, wedgeEarned, categoryId, onNext) {
  const card = document.getElementById('result-card');
  const icon = document.getElementById('result-icon');
  const text = document.getElementById('result-text');
  const correctDiv = document.getElementById('result-correct-answer');
  const factDiv = document.getElementById('result-fun-fact');
  const wedgeDiv = document.getElementById('result-wedge-info');
  const btnNext = document.getElementById('btn-next-turn');

  card.classList.remove('correct', 'incorrect');
  card.classList.add(isCorrect ? 'correct' : 'incorrect');

  icon.textContent = isCorrect ? '✅' : '❌';
  text.textContent = isCorrect ? 'Correct!' : 'Incorrect!';
  text.style.color = isCorrect ? 'var(--correct-color)' : 'var(--incorrect-color)';

  correctDiv.textContent = isCorrect ? '' : `The answer was: ${correctAnswer}`;
  factDiv.textContent = funFact;

  if (isCorrect && wedgeEarned) {
    const cat = getCategoryById(categoryId);
    wedgeDiv.textContent = `🏆 Wedge earned: ${cat.label}!`;
    wedgeDiv.style.color = cat.color;
  } else {
    wedgeDiv.textContent = '';
  }

  btnNext.textContent = isCorrect ? '🎲 Roll Again!' : 'Next Player';
  // Replace the old listener
  const newBtn = btnNext.cloneNode(true);
  btnNext.parentNode.replaceChild(newBtn, btnNext);
  newBtn.addEventListener('click', () => {
    hideOverlay('screen-result');
    onNext();
  });

  showScreen('screen-result');
}

// ============ WINNER SCREEN ============

export function showWinner(player) {
  const nameDiv = document.getElementById('winner-name');
  const pieDiv = document.getElementById('winner-pie');

  nameDiv.textContent = player.name;
  nameDiv.style.color = player.color;

  pieDiv.style.background = buildWedgePieStyle(player.wedges);

  showConfetti();
  showScreen('screen-winner');
}

export function showConfetti() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';

  const colors = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCB77', '#9B59B6', '#FF8A5C',
                  '#E87F3A', '#4A90D9', '#8B5CF6', '#34D399', '#FBBF24', '#F472B6'];

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (Math.random() * 10 + 5) + 'px';
    piece.style.height = (Math.random() * 10 + 5) + 'px';
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    piece.style.animationDuration = (Math.random() * 3 + 2) + 's';
    piece.style.animationDelay = (Math.random() * 2) + 's';
    container.appendChild(piece);
  }
}

export function initWinnerScreen(onPlayAgain) {
  document.getElementById('btn-play-again').addEventListener('click', onPlayAgain);
}
