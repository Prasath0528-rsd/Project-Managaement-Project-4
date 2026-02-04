import { useNavigate, Link } from "react-router-dom"

const Login = ({ setIsLoggedIn }) => {
    const navigate = useNavigate()

    const handleLogin = (e) => {
        e.preventDefault()
        setIsLoggedIn(true)
        navigate("/home")
    }

    return (
        <div className="center-box fade-in">
            <h1>LOGIN</h1>

            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" required />
                <input type="password" placeholder="Password" required />
                <button type="submit">LOGIN</button>
            </form>

            <p>
                Don't have an account?{" "}
                <Link to="/signup" style={{ color: "#00bcd4" }}>
                    Sign Up
                </Link>
            </p>
        </div>
    )
}

export default Login
