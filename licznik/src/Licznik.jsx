import { useState } from 'react'

function Licznik(props) {
    var [liczba, setTitle] = useState(props.liczba);
    function zwieksz() {
        liczba += 1;
        setTitle(liczba)
    }
    function zmniejsz() {
        liczba -= 1;
        setTitle(liczba)
    }
    function reset() {
        liczba = 0;
        setTitle(liczba)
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