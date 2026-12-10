import { useState } from "react";

function Formularz(props) {
    const [tekst, setTekst] = useState("");
    const [czerwony, setCzerwony] = useState(false);

    function dodaj() {
        if (tekst.trim() === "") {
            props.pokazBlad();
        } else {
            props.dodaj(tekst, czerwony);
            setTekst("");
        }
    }

    return (
        <div>
            <input
                type="text"
                placeholder="Dodaj nowe zadanie"
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
            />

            <input
                type="checkbox"
                checked={czerwony}
                onChange={(e) => setCzerwony(e.target.checked)}
            />

            <button onClick={dodaj}>Dodaj</button>
        </div>
    );
}

export default Formularz;
