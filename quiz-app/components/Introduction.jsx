export default function Introduction(props) {
    return (
        <header >
            <h1>Quizzical</h1>
            <p>Wellcome to the quiz app! Press "Start quiz" to enter the game!</p>
            <button className="button" onClick={props.startGame}>Start quiz</button>
        </header>
    )
}