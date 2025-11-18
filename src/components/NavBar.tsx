import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout } = useContext(AuthContext);

  return (
    <nav>
      <div>
        <Link to="/">Home</Link>
      </div>

      <div>
        {isAuthenticated === false ? (
          <Link to="/login">Login</Link>
        ) : (
          <>
          <Link to="/admin">Admin Page</Link>
            <button className="bg-gray-400 rounded-md p-2" onClick={() => logout()}>Log out</button>
            
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;