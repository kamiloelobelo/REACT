import { useState } from 'react'

function Licznik(props) {
    var [liczba, setLiczba] = useState(props.liczba);
    function zwieksz() {
        setLiczba(liczba + 1)
    }
    function zmniejsz() {
        setLiczba(liczba - 1)
    }
    function reset() {
        setLiczba(0)
    }

    return (
        <div className='button'>
            <h2><b>Licznik: {liczba}</b></h2>
            <button onClick={zwieksz}>Zwieksz</button>
            <button onClick={zmniejsz}>Zmniejsz</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}
export default Licznik;