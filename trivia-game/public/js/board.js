// Board module — renders the circular game board and manages player token positions

import { getBoardCategories, getBoardSize, getCategoryById, getAllCategories } from './game-state.js';

const RADIUS_PCT = 42; // percentage of half the board size

let boardEl = null;
let tokenElements = {};

export function initBoard() {
  boardEl = document.getElementById('game-board');
  renderBoardSpaces();
}

function getPositionStyle(position, size) {
  const sliceAngle = 360 / size;
  const angle = position * sliceAngle;
  const radians = (angle - 90) * (Math.PI / 180);
  const x = Math.cos(radians) * RADIUS_PCT;
  const y = Math.sin(radians) * RADIUS_PCT;
  return {
    top: `calc(50% + ${y}%)`,
    left: `calc(50% + ${x}%)`,
  };
}

function renderBoardSpaces() {
  // Remove any existing board spaces (but keep the center)
  boardEl.querySelectorAll('.board-space').forEach(el => el.remove());

  const boardCats = getBoardCategories();
  const size = getBoardSize();

  for (let i = 0; i < size; i++) {
    const space = document.createElement('div');
    const catInfo = boardCats[i];
    const cat = getCategoryById(catInfo.categoryId);

    space.className = `board-space${catInfo.isHQ ? ' hq' : ''}`;
    space.dataset.position = i;
    space.style.background = cat.color;

    // Position using percentage-based top/left
    const pos = getPositionStyle(i, size);
    space.style.top = pos.top;
    space.style.left = pos.left;

    boardEl.appendChild(space);
  }
}

export function renderPlayerTokens(players, currentPlayerIndex) {
  // Remove old tokens
  boardEl.querySelectorAll('.board-player-token').forEach(el => el.remove());
  tokenElements = {};

  const size = getBoardSize();

  // Group players by position to stack them
  const positionGroups = {};
  players.forEach((player, index) => {
    const pos = player.position;
    if (!positionGroups[pos]) positionGroups[pos] = [];
    positionGroups[pos].push({ player, index });
  });

  Object.entries(positionGroups).forEach(([pos, group]) => {
    group.forEach(({ player, index }, stackIndex) => {
      const token = document.createElement('div');
      token.className = `board-player-token${index === currentPlayerIndex ? ' active-turn' : ''}`;
      token.style.background = player.color;
      token.textContent = player.name.charAt(0).toUpperCase();
      token.dataset.playerIndex = index;

      if (parseInt(pos) === -1) {
        // Center position — stack players around center
        const offsetX = (stackIndex % 3 - 1) * 18;
        const offsetY = Math.floor(stackIndex / 3) * 18 - 5;
        token.style.top = `calc(50% + ${offsetY}px)`;
        token.style.left = `calc(50% + ${offsetX}px)`;
      } else {
        const position = parseInt(pos);
        const sliceAngle = 360 / size;
        const angle = position * sliceAngle;
        const radians = (angle - 90) * (Math.PI / 180);

        // Stack offset — move tokens slightly inward for each stacked player
        const stackRadiusOffset = stackIndex * 3;
        const r = RADIUS_PCT - stackRadiusOffset;

        const x = Math.cos(radians) * r;
        const y = Math.sin(radians) * r;

        token.style.top = `calc(50% + ${y}%)`;
        token.style.left = `calc(50% + ${x}%)`;
      }

      boardEl.appendChild(token);
      tokenElements[index] = token;
    });
  });
}

export function animateTokenMove(playerIndex, fromPos, toPos, players, currentPlayerIndex, callback) {
  const size = getBoardSize();
  const sliceAngle = 360 / size;
  const token = tokenElements[playerIndex];

  if (!token) {
    renderPlayerTokens(players, currentPlayerIndex);
    if (callback) callback();
    return;
  }

  // Calculate steps
  let steps = [];
  if (fromPos === -1) {
    steps = [toPos];
  } else {
    let current = fromPos;
    while (current !== toPos) {
      current = (current + 1) % size;
      steps.push(current);
    }
  }

  let stepIndex = 0;

  function moveStep() {
    if (stepIndex >= steps.length) {
      renderPlayerTokens(players, currentPlayerIndex);
      if (callback) callback();
      return;
    }

    const pos = steps[stepIndex];
    const angle = pos * sliceAngle;
    const radians = (angle - 90) * (Math.PI / 180);
    const x = Math.cos(radians) * RADIUS_PCT;
    const y = Math.sin(radians) * RADIUS_PCT;

    token.style.top = `calc(50% + ${y}%)`;
    token.style.left = `calc(50% + ${x}%)`;

    stepIndex++;
    setTimeout(moveStep, 150);
  }

  moveStep();
}

export function getSpaceCategory(position) {
  const boardCats = getBoardCategories();
  return boardCats[position];
}
