import { useContext, useEffect } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

function AdminPage() {
const {isAuthenticated} = useContext(AuthContext)
const navigate = useNavigate()

useEffect(() => {

    if (isAuthenticated === false) {
        navigate("/login");
    }
}, [])

    
    return (

        <h2>Welcome to Admin Page</h2>
    )
}
export default AdminPage;