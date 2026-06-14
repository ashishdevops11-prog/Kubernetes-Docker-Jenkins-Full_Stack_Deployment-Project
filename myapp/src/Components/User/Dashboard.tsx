import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import GET from "../../utils/Get"
import "./User_Dashboard.css"
import UserNavbar from "./UserNavbar"

function User_Dashboard() {
  const [restaurants, setRestaurants] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const restaurantData = await GET('/user/dashboard')

      console.log(
        'Fetched restaurant data:',
        restaurantData
      )

      setRestaurants(
        restaurantData.restaurants
      )
    }

    fetchData()
  }, [])

  return (
    <>
    <UserNavbar />
    <div className="dashboard-page">
      <div className="dashboard-container">

        <div className="dashboard-header">
          <h1>User Dashboard</h1>

          <p>
            Discover restaurants and explore
            delicious dishes
          </p>

          <Link
            to="/user/orders"
            className="orders-btn"
          >
            View My Orders
          </Link>
        </div>

        <div className="restaurants-section">
          <h2>Restaurants</h2>

          {restaurants && restaurants.length > 0 ? (
            <div className="restaurant-grid">
              
              {restaurants.map((restaurant) => (
                <div
                  className="restaurant-card"
                  key={restaurant.id}
                >
                  <h3>{restaurant.name}</h3>

                  <Link
                    to={`/user/restaurant/${restaurant.id}`}
                    className="view-btn"
                  >
                    View Dishes
                  </Link>
                </div>
              ))}

            </div>
          ) : (
            <p className="empty-text">
              No restaurants found.
            </p>
          )}
        </div>

      </div>
    </div>

    </>
  )
}

export default User_Dashboard