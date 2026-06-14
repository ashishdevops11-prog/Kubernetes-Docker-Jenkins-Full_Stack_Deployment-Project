import { Link } from "react-router-dom"
import "./UserNavbar.css"

function UserNavbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="logo">FoodApp</h2>
      </div>

      <div className="nav-links">
        <Link to="/user/dashboard">Home</Link>
        <Link to="/user/orders">My Orders</Link>
      </div>

      <div className="nav-right">
        <Link to="/" className="logout-btn">
          Logout
        </Link>
      </div>
    </nav>
  )
}

export default UserNavbar