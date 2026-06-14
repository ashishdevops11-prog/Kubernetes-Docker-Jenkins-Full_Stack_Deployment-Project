import { Link } from "react-router-dom"
import "./RestaurantNavbar.css"

function RestaurantNavbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="logo">Restaurant Panel</h2>
      </div>

      <div className="nav-links">
        <Link to="/restaurant/dashboard">Dashboard</Link>
        <Link to="/restaurant/dishes">Dishes</Link>
        <Link to="/restaurant/add_dish">Add Dish</Link>
      </div>

      <div className="nav-right">
        <Link to="/" className="logout-btn">
          Logout
        </Link>
      </div>
    </nav>
  )
}

export default RestaurantNavbar