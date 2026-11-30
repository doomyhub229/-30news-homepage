import logo from "../assets/images/logo.svg";
import Navigation from "./Navigation";

function Header() {


    return (

        <header>

            <img src={logo} alt="News Homepage logo" />

            <Navigation />

        </header>
    )

}

export default Header