
import { useState } from "react";

function ListaZadan() {
    const [zadania, setZadania] = useState([
        "Zjeść jabłko",
        "Zrobić herbatę",
        "Wynieść śmieci"
    ]);

    const [tekst, setTekst] = useState("");

    function dodaj() {
        if (tekst.trim() !== "") {
            setZadania([...zadania, tekst]);
            setTekst("");
        }
    }

    function usun(index) {
        setZadania(zadania.filter((zadanie, i) => i !== index));
    }

    return (
        <div>
            <h1>Lista Zadań</h1>

            <input
                type="text"
                placeholder="Dodaj nowe zadanie"
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
            />

            <button onClick={dodaj}>Dodaj</button>

            <ul>
                {zadania.map((zadanie, index) => (
                    <li key={index}>
                        {zadanie}{" "}
                        <button onClick={() => usun(index)}>
                            Usuń
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListaZadan;
