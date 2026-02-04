import { useNavigate } from "react-router-dom"

const Signup = () => {
    const navigate = useNavigate()

    const handleSignup = (e) => {
        e.preventDefault()
        alert("Signup successful! Please login.")
        navigate("/")
    }

    return (
        <div className="center-box fade-in">
            <h1>SIGNUP</h1>

            <form onSubmit={handleSignup}>
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email" required />
                <input type="password" placeholder="Password" required />
                <button type="submit">SIGN UP</button>
            </form>
        </div>
    )
}

export default Signup
