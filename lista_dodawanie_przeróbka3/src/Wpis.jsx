function Wpis(props) {
    return (
        <li>
            {props.tekst}{" "}
            <button onClick={props.gora}>
                <p>▲</p>
            </button>
            <button onClick={props.dol}>
                <p>▼</p>
            </button>
            <button onClick={props.usun}>
                <p>🗑</p>
            </button>
        </li>
    );
}

export default Wpis;
