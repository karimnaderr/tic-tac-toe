const Gameboard = (function(){
    let gameboard = ["","","","","","","","",""];
    const getBoard = ()=>{
        return gameboard;
    };
    const isCellEmpty = (index)=>{
        if(gameboard[index] == ""){
            return true;
        }else{
            return false;
        }
    };
    const resetBoard = ()=>{
        for(let i=0;i<gameboard.length;i++){
            gameboard[i] = "";
        }
        return gameboard;
    };
    const setCell = (index,marker)=>{
        if(isCellEmpty(index)){
            gameboard[index] = marker;
        }
        return gameboard;
    }

    return {
        getBoard,
        isCellEmpty,
        resetBoard,
        setCell,
    }

})();

function player(name,marker){
    return {name,marker};
}



const gameController = (function(){
    let player1 , player2, currentPlayer;
    let gameActive = false;
    const checkWin = ()=>{
       let winningCombinations = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]] ;
       const board = Gameboard.getBoard();
       for(let combo of winningCombinations){
        const [a,b,c]= combo;
        if(board[a] != "" && board[a]===board[b] && board[b]===board[c]){
            return true
        }
       }
       return false;
       
    }
    const playRound = (index)=>{
        if(! gameActive){return;}
        if(Gameboard.isCellEmpty(index)){
            Gameboard.setCell(index,currentPlayer.marker);
            GameDisplay.updateCell(index,currentPlayer.marker)
            if (checkWin()) {
                GameDisplay.updateGameState(`${currentPlayer.name} wins!`);
                gameActive = false;
                return;
            }
            if (!Gameboard.getBoard().includes("")) {
                GameDisplay.updateGameState("It's a draw!");
                gameActive = false;
                return;
            }
            currentPlayer = (currentPlayer === player1) ? player2 : player1;
            GameDisplay.updateGameState(`It's now ${currentPlayer.name}'s turn`);
        }
    }

    document.querySelector("#start").addEventListener("click",()=>{
        const p1name = document.querySelector("#player1").value || "Player 1";
        const p2name = document.querySelector("#player2").value || "Player 2";
    
        player1 = player(p1name,"X");
        player2 = player(p2name,"O");
        currentPlayer = player1;
        gameActive = true;

        GameDisplay.resetGame();
        GameDisplay.updateGameState(`${currentPlayer.name}'s turn`);
    });

    document.querySelector("#restart").addEventListener("click",()=>{
        GameDisplay.resetGame();
        gameActive = true;
        currentPlayer = player1;
        GameDisplay.setupBoard();
        GameDisplay.updateGameState("New game started! Player 1's turn");
    });
    return {
        playRound,
    };
})();

const GameDisplay = (function(){
    const container = document.querySelector(".container");
    const gameState = document.querySelector(".statements");


    const setupBoard = ()=>{
        const board = Gameboard.getBoard();
        container.innerHTML = "";
        for(let i=0;i<board.length;i++){
            const cellElement = document.createElement("div");
            cellElement.classList.add("cells");
            cellElement.textContent = board[i];
            cellElement.dataset.index = i;
            cellElement.addEventListener("click",()=>{
                gameController.playRound(i);
            });
            container.appendChild(cellElement);
        }
    }

    const updateCell = (index,marker)=>{
        const currentCell = document.querySelector(`[data-index = '${index}']`);
        currentCell.textContent = marker;
    }

    const resetGame = ()=>{
        Gameboard.resetBoard();
        GameDisplay.setupBoard();
        gameState.textContent = `New game started! Player 1's turn`
    }

    const updateGameState = (message) => {
        gameState.textContent = message;
    };

    return {
        setupBoard,
        updateCell,
        resetGame,
        updateGameState,
    }
})();

GameDisplay.setupBoard();

