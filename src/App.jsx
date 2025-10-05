import { useState } from "react"
import { Header } from "./components/Header"
import { Player } from "./components/Player"
import { GameBoard } from "./components/GameBoard"
import { Log } from "./components/Log"
import { GameOver } from "./components/GameOver.jsx"

import {WINNING_COMBINATIONS} from "./data/winningCondition.js";

const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
]

function App() {

  const [gameTurns, setGameTurns] = useState([]);

  let gameBoard = [...initialGameBoard.map(array => [...array])];
  
    for(const turn of gameTurns){
      const { square, player } = turn;
      const { row, col } = square;

      gameBoard[row][col] = player;
    }

    let winner = null;

  for(let combination of WINNING_COMBINATIONS){
    const firstSquaresSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquaresSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquaresSymbol = gameBoard[combination[2].row][combination[2].column];

    if(firstSquaresSymbol && firstSquaresSymbol === secondSquaresSymbol && firstSquaresSymbol === thirdSquaresSymbol){
      winner = firstSquaresSymbol;
    }
  }

  const hasDraw = gameTurns.length === 9 && !winner;

  const handledSelectSquare = (rowIndex, colIndex) => {
    setGameTurns((prevTunrs) =>{

      let currentPlayer = 'X';

      if(prevTunrs.length > 0 && prevTunrs[0].player === 'X'){
        currentPlayer = 'O';
      }

      const updatedTurns = [
        {square: {row: rowIndex, col: colIndex}, player: currentPlayer},
        ...prevTunrs
      ];

      return updatedTurns;
    })
  }

  const handledRestart = () => {
    setGameTurns([]);
  }

  return (
    <main>
      <Header />
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name="Player 1" symbol="X" isActive={gameTurns.currentPlayer}/>
          <Player name="Player 2" symbol="O" isActive={gameTurns.currentPlayer}/>
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={handledRestart}/>}
        <GameBoard onSelectedSquare={handledSelectSquare} board={gameBoard}/>
      </div>
      <Log turns={gameTurns}/>
    </main>
  )
}

export default App
