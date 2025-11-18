
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

function LoginPage() {
const {login} = useContext(AuthContext);

    const handleLogin = () => {
        // call login function from AuthContext
        login();
    }

    return (
        <main className="m-4">
            <h2 className="m-4">Log In Page</h2>
            <button className="bg-gray-400 rounded-md p-2" onClick={handleLogin}>Log In</button>
        </main>
    )
}
    export default LoginPage