function getRandomColor() {
  function getCol() {
    return Math.floor(Math.random() * 256);
  }
  let red = getCol();
  let green = getCol();
  let blue = getCol();

  return `rgb(${red}, ${green}, ${blue})`;
}

function handleSquareHover(event) {
  oldOpacity = parseFloat(event.target.style.opacity);
  let newOpacity = oldOpacity === 1 ? 0.1 : oldOpacity + 0.1;
  event.target.style.backgroundColor = getRandomColor();
  event.target.style.opacity = newOpacity;
  console.log({ newOpacity });
}

function drawGrid(gridWidth) {
  const divs = document.querySelectorAll('.inner-square');
  for (let div of divs) {
    div.remove();
  }

  const gridContainer = document.querySelector('#grid-container');
  for (let i = 1; i <= gridWidth ** 2; i++) {
    const gridSquare = document.createElement('div');
    gridSquare.classList.add('inner-square');
    gridSquare.style.flex = `0 0 calc(60vw / ${gridWidth} - 2px)`;
    gridSquare.style.aspectRatio = '1 / 1';
    gridSquare.style.border = '1px solid lightblue';
    gridSquare.style.opacity = 0.1;
    gridContainer.appendChild(gridSquare);

    gridSquare.addEventListener('mouseover', (e) => handleSquareHover(e));
  }
}

const inquirerBtn = document.querySelector('#inquirer');
inquirerBtn.addEventListener('click', handleInquirerClick);
function handleInquirerClick() {
  const min = 4;
  const max = 20;
  let newWidth = prompt(
    `How many square has to be wide the new grid (${min}-${max})?`,
  );
  newWidth = Number(newWidth);
  if (Number.isInteger(newWidth) && newWidth >= min && newWidth <= max) {
    drawGrid(newWidth);
  } else {
    alert('ok! 👌');
  }
}

drawGrid(4);
