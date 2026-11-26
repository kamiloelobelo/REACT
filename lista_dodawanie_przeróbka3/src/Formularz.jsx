import { useState } from "react";

function Formularz(props) {
    const [tekst, setTekst] = useState("");

    function dodaj() {
        if (tekst.trim() !== "") {
            props.dodaj(tekst);
            setTekst("");
        }
    }

    return (
        <div className="formularz">
            <input
                type="text"
                placeholder="Dodaj nowe zadanie"
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
            />

            <button onClick={dodaj}>
                Dodaj
            </button>
        </div>
    );
}

export default Formularz;
