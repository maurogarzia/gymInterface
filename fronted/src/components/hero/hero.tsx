import styles from "../hero/hero.module.css";
import image from "../../assets/gim.png"
function Hero() {
    return (
        <div className={styles.heroContainer}>
        <img src={image} alt="" className={styles.imagen}/>
            <h1>¿POR QUÉ ENTRENAR EN PRIME FITNESS?</h1>
            <h2>Entrená a tu propio ritmo con acceso total 24/7, equipamiento de última generación y clases grupales diseñadas para desafiarte todos los días.</h2>
            <div className={styles.containerBotones}> 
                <a href="" className={styles.botonBlanco}>Trabajá con nosotros</a>
                <a href="" className={styles.botonTransparente}>Empezar Ahora</a>
            </div>
        </div>

    );
}
export default Hero