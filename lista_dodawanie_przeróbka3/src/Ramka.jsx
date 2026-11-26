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
        <div className="ramka">
            <h1>Lista Zadań</h1>

            <Formularz dodaj={dodajZadanie} />

            {zadania.length === 0 ? (
                <p>No content</p>
            ) : (
                <ul>
                    {zadania.map((zadanie, index) => (
                        <Wpis
                            key={index}
                            tekst={zadanie}
                            usun={() => usunZadanie(index)}
                            disabledGora={index === 0}
                            disabledDol={index === zadania.length - 1}
                        />

                    ))}
                </ul>
            )}
        </div>
    );
}

export default Ramka;
