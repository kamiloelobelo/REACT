
import SimpleCard from './SimpleCard';
import './App.css';

const items1 = [
  {
    imageUrl: "https://static.wikia.nocookie.net/gensin-impact/images/2/25/Acama_Icon.png",
    title: "Zguba",
    description: "Zaginął mój kot. Mały, czarny i wnerwia. Znalazcę proszę o wiadomość."
  },
  {
    imageUrl: "https://static.wikia.nocookie.net/gensin-impact/images/3/35/Chongyun_Icon.png",
    title: "Transport",
    description: "Jadę w sobotę o 16-tej do Paczkowa. Mogę kogoś podrzucić."
  },
  {
    imageUrl: "https://static.wikia.nocookie.net/gensin-impact/images/5/51/Kamisato_Ayaka_Icon.png",
    title: "Za ciepło.",
    description: "Jutro, z powodu wysokiej temperatury, lodowisko nieczynne."
  },
  {
    imageUrl: "https://static.wikia.nocookie.net/gensin-impact/images/2/26/Amber_Avatar.png",
    title: "Grippe",
    description: "La grippe ou influenza est une maladie infectieuse et contagieuse fréquente, causée par certains virus à ARN."
  }
];

function App() {
  return items1.map((item, index) => <SimpleCard key={index} item={item} />);
}

export default App;
