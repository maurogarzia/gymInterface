import image from '../assets/fit.png'
import style from './Header.module.css'
function Header() {
    return (
        <div className={style.containerPrincipal}>
        <img src={image} alt="" className={style.logo} />
            <p className={style.item}>PRODUCTOS</p>
            <p className={style.item}>PLANES</p>
            <p className={style.item}>HORARIOS</p>
            <p className={style.item}>DISCIPLINAS</p>
            <p className={style.item}>INSTALACIONES</p>
        </div>
    );
}
export default Header
