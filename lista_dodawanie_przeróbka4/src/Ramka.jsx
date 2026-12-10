
import { useState } from "react";
import Formularz from "./Formularz";
import Wpis from "./Wpis";
import Overlay from "./Overlay";

function Ramka() {
    const [zadania, setZadania] = useState([
        { tekst: "Zjeść jabłko", czerwony: false },
        { tekst: "Zrobić herbatę", czerwony: false },
        { tekst: "Wynieść śmieci", czerwony: false }
    ]);

    const [overlayVisible, setOverlayVisible] = useState(false);

    function dodajZadanie(tekst, czerwony) {
        setZadania([...zadania, {
            tekst: tekst,
            czerwony: czerwony
        }]);
    }

    function usunZadanie(index) {
        setZadania(zadania.filter((zadanie, i) => i !== index));
    }

    function gora(index) {
        if (index > 0) {
            const nowe = [...zadania];

            [nowe[index], nowe[index - 1]] =
            [nowe[index - 1], nowe[index]];

            setZadania(nowe);
        }
    }

    function dol(index) {
        if (index < zadania.length - 1) {
            const nowe = [...zadania];

            [nowe[index], nowe[index + 1]] =
            [nowe[index + 1], nowe[index]];

            setZadania(nowe);
        }
    }

    return (
        <div>
            <h1>Lista Zadań</h1>

            <Formularz
                dodaj={dodajZadanie}
                pokazBlad={() => setOverlayVisible(true)}
            />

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
                            gora={() => gora(index)}
                            dol={() => dol(index)}
                            disabledGora={index === 0}
                            disabledDol={index === zadania.length - 1}
                        />
                    ))}
                </ul>
            )}

            {overlayVisible && (
                <Overlay
                    tekst="Nie można dodać pustego zadania!"
                    onClose={() => setOverlayVisible(false)}
                />
            )}
        </div>
    );
}

export default Ramka;
