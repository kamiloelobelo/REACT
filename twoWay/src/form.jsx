import { useState } from "react";

function InputForm(){
    const [enteredInput, setEnteredInput] = useState('');

    function inputChangeHandler(event){
        setEnteredInput(event.target.value);
    }

    function submitHandler(event){
        event.preventDefault();
        const inputData = enteredInput;
        setEnteredInput('');
    }

    return(
        <form onSubmit={submitHandler}>
            <label>input</label>
            <input type='text' value={enteredInput} onChange={inputChangeHandler}/>
            <p>Liczba znaków: {enteredInput.length}</p>
        </form>
    )
}

export default InputForm;