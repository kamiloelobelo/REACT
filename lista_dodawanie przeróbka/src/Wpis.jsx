
function Wpis(props) {
    return (
        <li>
            {props.tekst}{" "}
            <button onClick={props.usun}>
                Usuń
            </button>
        </li>
    );
}

export default Wpis;
