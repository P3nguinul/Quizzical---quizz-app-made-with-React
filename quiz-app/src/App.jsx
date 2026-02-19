import React from 'react'
import Introduction from "../components/Introduction"
import Main from '../components/Main'

export default function App(){
    const [gameStarted, setGameStarted] = React.useState(false)

    function startGame() {  
        setGameStarted(prevState => !prevState)
    }

    return (
        <>
        {!gameStarted && <Introduction startGame={startGame} />}
        {gameStarted && <Main />}
        </> 
    )
}