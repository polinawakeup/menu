import { NavLink } from "react-router-dom";

function Menu() {
    const makeClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? "menu__item menu__item-active" : "menu__item";

    return (
        <nav className="menu">
            <NavLink to="/" end className={makeClass}>Главная</NavLink>
            <NavLink to="/drift" className={makeClass}>Дрифт-такси</NavLink>
            <NavLink to="/timeattack" className={makeClass}>Time Attack</NavLink>
            <NavLink to="/forza" className={makeClass}>Forza Karting</NavLink>
        </nav>
    );
}

export default Menu;