function przycisk({nazwa, onKlik}){
    return(
        <button onClick={() => onKlik(nazwa)}>{nazwa}</button>
    )

}

export default przycisk;