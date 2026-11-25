import { useState } from "react";
import Formularz from "./Formularz";
import Wpis from "./Wpis";

function Ramka() {
    const [zadania, setZadania] = useState([
        "Zjeść jabłko",
        "Zrobić herbatę",
        "Wynieść śmieci"
    ]);

    function dodajZadanie(tekst) {
        setZadania([...zadania, tekst]);
    }

    function usunZadanie(index) {
        setZadania(zadania.filter((zadanie, i) => i !== index));
    }

    return (
        <div>
            <h1>Lista Zadań</h1>

            <Formularz dodaj={dodajZadanie} />

            {zadania.length === 0 ? (
                <p>No content</p>
            ) : (
                <ul>
                    {zadania.map((zadanie, index) => (
                        <Wpis
                            Key={index}
                            tekst={zadanie}
                            usun={() => usunZadanie(index)}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Ramka;
