import { useState } from "react";
import Formularz from "./Formularz";
import Wpis from "./Wpis";

function Ramka() {
    
    const [zadania, setZadania] = useState([
        {"tekst": "Zjeść jabłko", czerwony: false},
        {"tekst": "Zrobić herbatę", czerwony: false},
        {"tekst": "Wynieść śmieci", czerwony: false}
    ]);
    const [czerwony, setCzerwony] = useState(false);

    function dodajZadanie(tekst, czerwony) {
        setZadania([...zadania, { tekst, czerwony }]);
    }

    function usunZadanie(index) {
        setZadania(zadania.filter((zadanie, i) => i !== index));
    }

    return (
        <div className="ramka">
            <h1>Lista Zadań</h1>

            <Formularz dodaj={dodajZadanie} czerwony={czerwony} setCzerwony={setCzerwony} />

            {zadania.length === 0 ? (
                <p>No content</p>
            ) : (
                <ul>
                    {zadania.map((zadanie, index) => (
                        <Wpis
                            key={index}
                            tekst={zadanie.tekst}
                            czerwony={zadanie.czerwony}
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
