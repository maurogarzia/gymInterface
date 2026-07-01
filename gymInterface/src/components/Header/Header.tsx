import image from '../../assets/PrimeFitness.png'
import style from './Header.module.css'

function Header() {

    // logic

    return (
        <div className={style.containerPrincipal}>
            <img src={image} alt="" />
            <p className={style.item}>Productos</p>
            <p className={style.item}>Planes</p>
            <p className={style.item}>Horarios</p>
            <p className={style.item}>Disciplinas</p>
            <p className={style.item}>Instalaciones</p>
        </div>
    )
}

export default Header