import React from "react"
import Die from "./Components/Die"
import { nanoid } from "nanoid";
import ReactConfetti from "react-confetti";
export default function App () {

    const [dice, setDice] = React.useState(allNewDice())

    const [tenzies, setTenzies] = React.useState(false)

    React.useEffect(() => {
        const allHeld = dice.every(die => die.isHeld)
        const firstValue = dice[0].value
        const allSameValue = dice.every(die => die.value === firstValue)
        if (allHeld && allSameValue) {
            setTenzies(true)
            // console.log("you won")
        }

    }, [dice])

    function generateNewDie () {
        return {
            value: Math.floor(Math.random() * 6 ), 
            isHeld: false,
            id: nanoid()
        }
    }

    function allNewDice () {
        const diceArray = [];
        for (let i = 0; i < 10; i++) {
            // diceArray.push(Math.floor(Math.random() * 8 ) + 1)
            diceArray.push(generateNewDie())
        }
        return diceArray
    }

    

    // function rollDice() {
    //     setDice(allNewDice())
    // }

    // instead of creating all new dice , we do need now to look at the old dice

    function rollDice() {

        if(!tenzies) {
            setDice(oldDice => oldDice.map(die => {
                return die.isHeld ? die : generateNewDie()
            }))
        } else {
            setTenzies(false)
            setDice(allNewDice())
        }
    }

    
    function holdDice(id) {
        setDice(oldDice => oldDice.map(die => {
            return die.id === id ? 
                {...die, isHeld: !die.isHeld} : die
        }))
    }

    const diceElements = dice.map(die => (
        // <Die value={die} />
        <Die 
            key={die.id}
            value={die.value} 
            isHeld={die.isHeld}
            holdDice={() => holdDice(die.id)}
        />
    ))

    return (
        <main>
            {tenzies && <ReactConfetti />}
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze as the current begins to roll </p>
            <div className="dice-container">
                {diceElements}
            </div>


            <button 
                onClick={rollDice} 
                className="roll-dice"
            >
                {tenzies ? "New Game" : "Roll"}
            </button>

            {/* <div className="dice-container">
                <Die value="1" />
                <Die value="2" />
                <Die value="3" />
                <Die value="4" />
                <Die value="5" />
                <Die value="6" />
                <Die value="1" />
                <Die value="1" />
                <Die value="1" />
                <Die value="1" />
            </div> */}
        </main>
    )
}