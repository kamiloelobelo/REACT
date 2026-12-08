import React, { useState } from 'react';
import './Overlay.css';

const Overlay = ({ text, onClose }) => {
    return(
        <div className="overlay">
            <div className="overlay-content">
                <p>{text}</p>
                <button className="close-button" onClick={onClose}>Zamknij</button>
            </div>
        </div>
    )
}

const App = () => {
    const [isOverlayVisible, setOverlayVisible] = useState(false);

    return (
        <div>
            <button onClick={() => setOverlayVisible(true)}>Pokaż Overlay</button>
            {isOverlayVisible && (<Overlay text="To jest przeźroczysty Overlay!" onClose={() => setOverlayVisible(false)} />)}
        </div>
    )
}