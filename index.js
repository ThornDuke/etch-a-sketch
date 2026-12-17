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

// TODO
//
// go on from here
function createNewGrid(gridWidth) { };

const inquirerBtn = document.querySelector('#inquirer');
inquirerBtn.addEventListener('click', handleInquirerClick);
function handleInquirerClick() {
  let newWidth = prompt('How many square has to be wide the new grid (4-10)?')
  if ((Number.isInteger(newWidth)) && (4 <= newWidth <= 10)) {
    createNewGrid(newWidth);
  } else {
    alert('ok! 👌')
  }
}