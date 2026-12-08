function Wpis(props) {
    return (
        <li className="wpis">
            <span className={props.czerwony ? "czerwony" : ""}>
                {props.tekst}
            </span>
            <div className="przyciski">
                <button onClick={props.gora} disabled={props.disabledGora}>
                    <p>▲</p>
                </button>
                <button onClick={props.dol} disabled={props.disabledDol}>
                    <p>▼</p>
                </button>
                <button onClick={props.usun}>
                    <p>🗑</p>
                </button>
            </div>
        </li>
    );
}

export default Wpis;
