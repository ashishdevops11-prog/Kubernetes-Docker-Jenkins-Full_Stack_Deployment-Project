import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import GET from "../../utils/Get"
import "./Restaurant_Dishes.css"
import RestaurantNavbar from "./RestaurantNavbar"

function Restaurant_Dishes() {
  const [dishes, setDishes] = useState([])

  useEffect(() => {
    const fetchDishes = async () => {
      const dishesData = await GET(
        '/restaurant/dish'
      )

      setDishes(dishesData)

      console.log(
        'Dishes fetched from server:',
        dishesData
      )
    }

    fetchDishes()
  }, [])

  return (
    <>
    <RestaurantNavbar />
    <div className="restaurant-dishes-page">
      <div className="restaurant-dishes-container">

        <div className="restaurant-dishes-header">
          <h1>Manage Dishes</h1>

          <p>
            Create, view, and manage your
            restaurant menu
          </p>

          <div className="actions">
            <Link
              to="/restaurant/add_dish"
              className="primary-btn"
            >
              Add Dish
            </Link>

            <Link
              to="/restaurant/dashboard"
              className="secondary-btn"
            >
              Back to Dashboard
            </Link>
          </div>

        </div>

        <div className="table-wrapper">

          {dishes && dishes.length > 0 ? (
            <table className="dishes-table">

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Origin</th>
                </tr>
              </thead>

              <tbody>

                {dishes.map((dish) => (
                  <tr key={dish.id}>

                    <td>{dish.name}</td>

                    <td>
                      {dish.description}
                    </td>

                    <td>
                      $
                      {dish.price.toFixed(2)}
                    </td>

                    <td>{dish.origin}</td>

                  </tr>
                ))}

              </tbody>

            </table>
          ) : (
            <p className="empty-text">
              No dishes found.
            </p>
          )}

        </div>

      </div>
    </div>
    </>
  )
}

export default Restaurant_Dishes