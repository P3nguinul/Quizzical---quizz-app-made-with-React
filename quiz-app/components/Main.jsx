import { useEffect, useState } from "react"
import { questions } from "./questions"
import clsx from 'clsx'

function decodeString(html) {
    const textarea = document.createElement("textarea");
    textarea.innerHTML = html;
    return textarea.value;
}
export default function Main() {

const [formData, setFormData] = useState([])
const [correctAnsweredCount, setCorrectAnsweredCount] = useState(null)
const [isGameFinished, setIsGameFinished ] = useState(false)

useEffect(() => {
    try {
        fetch('https://opentdb.com/api.php?amount=5&type=multiple')
        .then(res => res.json())
        .then(data => {
            const preparedData = data.results.map(question => {

                const decodedCorrect = decodeString(question.correct_answer);
                const decodedIncorrect = question.incorrect_answers.map(answer => decodeString(answer));

            const allAnswers = [...decodedIncorrect]
            const randomIndex = Math.floor(Math.random() * (allAnswers.length + 1))
            allAnswers.splice(randomIndex, 0, decodedCorrect )
                return {...question,
                        question: decodeString(question.question),
                        correct_answer: decodedCorrect,
                        incorrect_answers: decodedIncorrect,
                        allAnswers: allAnswers,
                        isSelected: false
                }
    })
        setFormData(preparedData)
        setIsGameFinished(false)
        setCorrectAnsweredCount(null)
        })
    } catch (err) {
        setFormData(questions)
        console.log('There has been an error with the api, loading the placeholder questions... Error:', err)
    }
}, [isGameFinished])


function handleForm(aformData) {
    const answersArray = Array.from(aformData.values())

     let correctAnswersCount = 0 
     const newState = []

    answersArray.map((answer,index) => {
        if(answer === formData[index].correct_answer ){
            correctAnswersCount++
            newState.push({
                ...formData[index],
                isSelected: answer,
                isCorrect: true
            })
        } else {
            newState.push({
                ...formData[index],
                isSelected: answer,
                isCorrect: false
            })
        }
    })
    setCorrectAnsweredCount(correctAnswersCount)
    setFormData(newState)
}

function restartGame() {
    setIsGameFinished(true)
}

const questionsElements = formData.map((question, index) => {
    
    return (
        <div key={index} className="question-container">
            <label className="question">{question.question}</label>
            <div className="answers-container">
                {question.allAnswers.map((answer, aIndex) => {

                   const className=clsx('answer-button',{
                                     'correct-answer' : (question.isSelected) && answer === question.correct_answer,
                                     'correct' : (question.isSelected === answer) && (question.isSelected === question.correct_answer) ,
                                     'incorrect' : (question.isSelected === answer) && (question.incorrect_answers.includes(question.isSelected)),
                                     'end' : (question.isSelected)
                                       })
                  return (
                  <label key={aIndex} className={className}>
                    <input 
                        type="radio" 
                        name={`question-${index}`} 
                        value={answer}
                        className="radio-input"
                        required
                        disabled={correctAnsweredCount !== null}
                    />
                    <span>{answer}</span>
                </label>
            )})}
                
            </div>

        </div>
    )
})

    return (
        <main>
            <form action={handleForm}>
                {questionsElements}
                {correctAnsweredCount
                    ?  <div className="final-statistics-container"><h1>You scored {correctAnsweredCount}/5 correct answers</h1><button className="button" type="button" onClick={restartGame}>Play again</button></div> 
                    : <button className="button">Check answers</button>}
            </form>
        </main>
    )
}