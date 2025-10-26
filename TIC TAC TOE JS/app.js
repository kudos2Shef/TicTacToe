

const cells = document.querySelectorAll('.cell');
const restartBtn = document.querySelector('#restartBtn')
const statusText =document.getElementById('statusText');
const dia = document.getElementById('dia');
const showText = document.getElementById('showText');
const winText = document.getElementById('winner'); 
const infoText = document.getElementById('infoText');
const winningCondition =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

let options= ['','','','','','','','',''];
let currentPlayer ='X';
let running = false;

initializeGame();
function initializeGame(){
    cells.forEach(cell => cell.addEventListener('click',cellClicked))
    restartBtn.addEventListener('click',restartGame);
    statusText.textContent = `Player ${currentPlayer}'s turn `;
    running = true;
}

function cellClicked(){
    const cellIndex = this.getAttribute('cellIndex');

    if(options[cellIndex]!='' || !running){
        return;
    }
    updateCell(this,cellIndex)// running true + options[cellIndex] = '' empty.
    checkWinner();
}
function updateCell(cell,index){
    //console.log('cell',cell)
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add('clicked-cell');

}

function changePlayer(){
    currentPlayer = (currentPlayer == 'X') ? 'O':'X';
    statusText.textContent = `Player ${currentPlayer}'s turn ` ;

}
function checkWinner(){
    let roundWon = false;
    let winCellA;
    let winCellB;
    let winCellC;
    const win = [winCellA,winCellB,winCellC];
    for(let i=0 ; i < winningCondition.length; i++ )
    {
        const condition = winningCondition[i];
        const cellA = options[condition[0]];
        const cellB = options[condition[1]];
        const cellC = options[condition[2]];
        if(cellA == '' || cellB == '' || cellC == ''){
            continue;
        }

        if(cellA == cellB && cellB == cellC){
            roundWon = true;
          
            winCellA = condition[0];
            winCellB = condition[1];
            winCellC = condition[2];
            //console.log("hello",winCellA,winCellB,winCellC,condition);

            break;
        }
    }

    if(roundWon){
        statusText.textContent = `Player ${currentPlayer} wins!`;
        running = false;
        //dia.open = true;// this works
        winner.textContent = 'CONGRATULATIONS !!! ';
        infoText.textContent = 'YOU WON THIS ROUND'
        showText.textContent = `Player ${currentPlayer} wins!`;
        dia.show();
        //console.log("hello",winCellA,winCellB,winCellC);
        
       /* for(let i = 0; i<win.length;i++){
            addWinnerClass(win[i])
            console.log('yes') // classlist.add('win-cell') not working but everything is fine so addWinnerClass(winCellA) three times.
        }*/

        addWinnerClass(winCellA);
        addWinnerClass(winCellB);
        addWinnerClass(winCellC);
        //dia.showModal()
        
    }

    else if(!options.includes('')){
        
        winner.textContent = 'OOPS ! TRY AGAIN  '
        infoText.textContent = 'BETTER LUCK NEXT TIME !!'
        statusText.textContent = 'Draw!';
        showText.textContent = 'It is Draw!';
        dia.show();

    }
    else{
        changePlayer();
    }

   
}

function restartGame(){
    dia.close();
    currentPlayer = 'X';
    options = ['','','','','','','','',''];
    statusText.textContent = `Player ${currentPlayer}'s turn`;
    cells.forEach(cell => {
        cell.textContent = "" ;// assign each cell as empty
        cell.classList.remove('clicked-cell');
        cell.classList.remove('win-cell');
        cell.style.backgroundColor = '';
      
        initializeGame();
        //cell.addEventListener('click',cellClicked);
       
    }) 
    
    
    running = true;


}
function addWinnerClass(index){
    cells.forEach(cell => {
        if(cell.getAttribute('cellIndex') == index)
        {
           // console.log('yes',index);
            cell.classList.add('win-cell');
            cell.style.backgroundColor = ' olivedrab';
           

            
        }
    })
    //console.log(cells)
}

