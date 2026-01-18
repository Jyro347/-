function randomNumber(min, max) { 
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function newArr(min, max){
  const newNumber = []
  
  for (let i = 0; i < 30; i++){ 
    newNumber.push(randomNumber(min, max));
  }
  return newNumber
}

const table = document.createElement('table')

const numbers = newArr(0, 99)

for (let row = 0; row < 5; row++) {
  const tr = document.createElement('tr')
  for (let col = 0; col < 6; col++) {
    const td = document.createElement('td')
    const index = row * 6 + col
    const number = numbers[index]
    td.textContent = number

    if (number > 50) {
      td.style.background = 'orange'
    }
    tr.appendChild(td)
  }
  table.appendChild(tr)
}

let currentRow = null
let currentCell = 0

function pepe() {
  if (!currentRow || currentCell >= 6) {
    currentRow = document.createElement('tr')
    table.appendChild(currentRow)
    currentCell = 0
  }

  const newCell = document.createElement('td')
  const newNumber = randomNumber(0, 99)
  newCell.textContent = newNumber

  if (newNumber > 50) {
    newCell.style.background = 'orange'
  }

  currentRow.appendChild(newCell)
  currentCell++ 
}

document.body.appendChild(table)