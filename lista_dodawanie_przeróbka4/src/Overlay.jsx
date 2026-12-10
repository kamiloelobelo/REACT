import styles from "./Overlay.module.css";

function Overlay(props) {
    return (
        <div className={styles.overlay}>
            <div className={styles.overlayContent}>
                <p>{props.tekst}</p>

                <button
                    className={styles.closeButton}
                    onClick={props.onClose}
                >
                    Zamknij
                </button>
            </div>
        </div>
    );
}

export default Overlay;
