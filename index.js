const gridContainer = document.querySelector('#grid-container');
for (let i = 1; i <= 16; i++) {
  const gridSquare = document.createElement('div');
  gridSquare.classList.add('square');
  gridContainer.appendChild(gridSquare);
}