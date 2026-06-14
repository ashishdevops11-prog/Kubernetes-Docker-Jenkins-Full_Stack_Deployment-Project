import { useEffect, useState } from "react"
import GET from "../../utils/Get"
import { useParams, useNavigate } from "react-router-dom"
import Dishesh from "./helpers/Dishesh"
import "./User_Dishes.css"
import UserNavbar from "./UserNavbar"

function User_Dishes() {
  const [dishes, setDishes] = useState([])
  const [purchasedQuantities, setPurchasedQuantities] =
    useState({})

  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      const dishData = await GET(
        `/user/restaurant/${id}/dishes`
      )

      setDishes(dishData.dishes)
    }

    fetchData()
  }, [id])

  const totalCost = Object.entries(
    purchasedQuantities
  ).reduce((total, [id, quantity]) => {
    const dish = dishes.find(
      (d) => d.id === Number(id)
    )

    return (
      total +
      (dish ? dish.price * quantity : 0)
    )
  }, 0)

  return (
    <>
    <UserNavbar />
    <div className="dishes-page">
      <div className="dishes-container">

        <div className="dishes-header">
          <h1>Restaurant Dishes</h1>

          <p>
            Explore dishes and place your
            order
          </p>
        </div>

        <div className="dishes-table-wrapper">

          {dishes && dishes.length > 0 ? (
            <table className="dishes-table">

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Origin</th>
                  <th>Quantity</th>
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

                    <td>
                      <div className="quantity-controls">

                        <button
                          className="quantity-btn"
                          onClick={() => {
                            const newQuantities =
                              {
                                ...purchasedQuantities
                              }

                            if (
                              newQuantities[
                                dish.id
                              ] > 0
                            ) {
                              newQuantities[
                                dish.id
                              ] -= 1
                            }

                            setPurchasedQuantities(
                              newQuantities
                            )
                          }}
                        >
                          -
                        </button>

                        <span className="quantity-value">
                          {purchasedQuantities[
                            dish.id
                          ] || 0}
                        </span>

                        <button
                          className="quantity-btn"
                          onClick={() => {
                            const newQuantities =
                              {
                                ...purchasedQuantities
                              }

                            newQuantities[
                              dish.id
                            ] =
                              (
                                newQuantities[
                                  dish.id
                                ] || 0
                              ) + 1

                            setPurchasedQuantities(
                              newQuantities
                            )
                          }}
                        >
                          +
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>
          ) : (
            <p className="empty-dishes">
              No dishes found.
            </p>
          )}

        </div>

        <div className="purchase-section">

          <div className="total-card">
            <h2>
              Total Cost:
              <span>
                ${totalCost.toFixed(2)}
              </span>
            </h2>
          </div>

          <button
            className="purchase-btn"
            onClick={() =>
              Dishesh(
                {
                  dishes: Object.entries(
                    purchasedQuantities
                  )
                    .filter(
                      ([, quantity]) =>
                        quantity > 0
                    )
                    .map(
                      ([id, quantity]) => ({
                        id: Number(id),
                        quantity
                      })
                    )
                },
                id,
                navigate
              )
            }
          >
            Purchase
          </button>

        </div>

      </div>
    </div>
    </>
  )
}

export default User_Dishes