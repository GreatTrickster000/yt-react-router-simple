import { useContext } from "react"
import { UserContext } from "../context/UserContext"
import Navigation from "./Navigation/Navigaton"

const Header = () => {

    const { isLoggedIn, setIsLoggedIn } = useContext(UserContext)
    return <header>
        {isLoggedIn && <button onClick={() => setIsLoggedIn(false)}>Logout</button>}
        <Navigation/>
    </header>
}

export default Header