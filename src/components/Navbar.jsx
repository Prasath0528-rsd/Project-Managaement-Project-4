import { Link, useNavigate } from "react-router-dom"

const Navbar = ({ setIsLoggedIn }) => {
    const navigate = useNavigate()

    const logout = () => {
        setIsLoggedIn(false)
        navigate("/")
    }

    return (
        <div className="navbar">
            <h2>PROJECT MANAGEMENT</h2>
            <div>
                <Link to="/home">HOME</Link>
                <Link to="/about">ABOUT</Link>
                <Link to="/contact">CONTACT</Link>
                <Link to="/employees">EMPLOYEES</Link>
                <Link to="/projects">PROJECTS</Link>
                <button onClick={logout}>LOGOUT</button>
            </div>
        </div>
    )
}

export default Navbar
