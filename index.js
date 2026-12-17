function handleSquareHover(event) {
  event.target.style.backgroundColor = '#ffd700';
}

const gridContainer = document.querySelector('#grid-container');
for (let i = 1; i <= 16; i++) {
  const gridSquare = document.createElement('div');
  gridSquare.classList.add('square');
  gridSquare.addEventListener('mouseover', e => handleSquareHover(e));
  gridContainer.appendChild(gridSquare);
}