import {useState} from "react";

function MyButton(props) {
    const [title, setTitle] = useState(props.title);
    function process(){
        setTitle('New title');
    }

    return (
        <div className="button">
            <h2>{title}</h2>
            <button onClick={process}>Click</button>
        </div>
    );
}
export default MyButton;