
import { useState } from "react";
import "./prostokat.css";

function ColorPicker() {
    const [red, setRed] = useState(156);
    const [green, setGreen] = useState(93);
    const [blue, setBlue] = useState(189);

    const color = `rgb(${red}, ${green}, ${blue})`;

    return (
        <div className="color-picker">
            <h1>Ustaw kolor prostokąta</h1>

            <div
                className="color-box"
                style={{ backgroundColor: color }}
            ></div>

            <div className="rgb-controls">
                <label>
                    <span>R:</span>
                    <input
                        type="range"
                        min="0"
                        max="255"
                        value={red}
                        onChange={(e) => setRed(Number(e.target.value))}
                    />
                    <span>{red}</span>
                </label>

                <label>
                    <span>G:</span>
                    <input
                        type="range"
                        min="0"
                        max="255"
                        value={green}
                        onChange={(e) => setGreen(Number(e.target.value))}
                    />
                    <span>{green}</span>
                </label>

                <label>
                    <span>B:</span>
                    <input
                        type="range"
                        min="0"
                        max="255"
                        value={blue}
                        onChange={(e) => setBlue(Number(e.target.value))}
                    />
                    <span>{blue}</span>
                </label>
            </div>

            <p>Kolor: {color}</p>
        </div>
    );
}

export default ColorPicker;
