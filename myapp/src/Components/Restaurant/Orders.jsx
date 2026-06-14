import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import GET from "../../utils/Get"
import Ordersh from "./helpers/Ordersh"
import "./Restaurant_Order.css"
import RestaurantNavbar from "./RestaurantNavbar"

function Restaurant_Order() {
  const [order, setOrder] = useState([])
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await GET(`/order/${id}`)
        setOrder(data.order)

        console.log(
          "Order fetched from server:",
          data.order
        )
      } catch (error) {
        console.error(
          "Error fetching order:",
          error
        )
      }
    }

    fetchOrders()
  }, [id])

  const totalBill =
    order?.dishes?.reduce(
      (total, dish) =>
        total +
        (dish.details?.price || 0) *
          dish.quantity,
      0
    ) || 0

  return (
    <>
    <RestaurantNavbar />
    <div className="restaurant-order-page">
      <div className="restaurant-order-container">

        {order ? (
          <>
            <div className="order-header">
              <h1>Order Details</h1>

              <p>
                Manage and update order
                status
              </p>
            </div>

            <div className="order-info-card">

              <div className="info-item">
                <span>Order ID</span>
                <p>{order.id}</p>
              </div>

              <div className="info-item">
                <span>Customer ID</span>
                <p>{order.userId}</p>
              </div>

              <div className="info-item">
                <span>Timestamp</span>
                <p>
                  {new Date(
                    order.createdAt
                  ).toLocaleString()}
                </p>
              </div>

              <div className="info-item">
                <span>Status</span>

                <p
                  className={`status-badge ${order.status?.toLowerCase()}`}
                >
                  {order.status}
                </p>
              </div>

            </div>

            {order.dishes &&
            order.dishes.length > 0 ? (
              <div className="dishes-section">

                <h2>Dishes in this Order</h2>

                <div className="table-wrapper">

                  <table className="dishes-table">

                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Origin</th>
                        <th>Quantity</th>
                      </tr>
                    </thead>

                    <tbody>
                      {order.dishes.map(
                        (dish) => (
                          <tr key={dish.id}>
                            <td>
                              {
                                dish.details
                                  ?.name
                              }
                            </td>

                            <td>
                              $
                              {dish.details?.price.toFixed(
                                2
                              )}
                            </td>

                            <td>
                              {
                                dish.details
                                  ?.origin
                              }
                            </td>

                            <td>
                              {
                                dish.quantity
                              }
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>

                  </table>

                </div>

              </div>
            ) : null}

            {order?.dishes?.length > 0 ? (
              <div className="action-section">

                <div className="bill-card">
                  <h3>
                    Total Bill:
                    <span>
                      ${totalBill.toFixed(
                        2
                      )}
                    </span>
                  </h3>
                </div>

                <div className="action-buttons">

                  {order.status ===
                    "PENDING" && (
                    <>
                      <button
                        className="accept-btn"
                        onClick={() =>
                          Ordersh(
                            order.id,
                            "CONFIRMEDBYRESTAURANT",
                            navigate
                          )
                        }
                      >
                        Accept Order
                      </button>

                      <button
                        className="reject-btn"
                        onClick={() =>
                          Ordersh(
                            order.id,
                            "REJECTEDBYRESTAURANT",
                            navigate
                          )
                        }
                      >
                        Reject Order
                      </button>
                    </>
                  )}

                  {order.status ===
                    "CONFIRMEDBYRESTAURANT" && (
                    <button
                      className="primary-btn"
                      onClick={() =>
                        Ordersh(
                          order.id,
                          "PREPARING",
                          navigate
                        )
                      }
                    >
                      Mark as Preparing
                    </button>
                  )}

                  {order.status ===
                    "PREPARING" && (
                    <button
                      className="primary-btn"
                      onClick={() =>
                        Ordersh(
                          order.id,
                          "OUTFORDELIVERY",
                          navigate
                        )
                      }
                    >
                      Mark as Out for Delivery
                    </button>
                  )}

                </div>

              </div>
            ) : null}
          </>
        ) : (
          <p className="empty-order">
            No Order Found
          </p>
        )}

      </div>
    </div>
    </>
  )
}

export default Restaurant_Order