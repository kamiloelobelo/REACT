import { useState } from 'react'
import './App.css'
import Przycisk from "./przucisk";
import Info from "./info";

function App() {
  const [tekst, setTekst] = useState("")

  function klik(nazwa) {
    setTekst("Kliknięto  " + nazwa)
  }

  return (
    <div>
      <Info tekst={tekst} />
      <Przycisk nazwa="Jeden" onKlik={klik} />
      <Przycisk nazwa="Dwa" onKlik={klik} />
      <Przycisk nazwa="Trzy" onKlik={klik} />
      <Przycisk nazwa="Cztery" onKlik={klik} />
    </div>
    )
}

export default App
