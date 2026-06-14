import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import GET from "../../utils/Get"
import "./Restaurant_Dashboard.css"
import RestaurantNavbar from "./RestaurantNavbar"

function Restaurant_Dashboard() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const data = await GET('/orders')

      setOrders(data.orders)

      console.log(
        'Dashboard data:',
        data
      )
    }

    fetchData()
  }, [])

  const groupedOrders = [
    {
      title: "Pending Orders",
      status: "PENDING",
      className: "pending"
    },
    {
      title: "Accepted Orders",
      status: "CONFIRMEDBYRESTAURANT",
      className: "confirmed"
    },
    {
      title: "Preparing Orders",
      status: "PREPARING",
      className: "preparing"
    },
    {
      title: "Rejected Orders",
      status: "REJECTEDBYRESTAURANT",
      className: "rejected"
    },
    {
      title: "Out For Delivery",
      status: "OUTFORDELIVERY",
      className: "delivery"
    }
  ]

  return (
    <>
    <RestaurantNavbar />
    <div className="restaurant-dashboard-page">
      <div className="restaurant-dashboard-container">

        <div className="restaurant-dashboard-header">
          <h1>Restaurant Dashboard</h1>

          <p>
            Manage orders and monitor
            restaurant activity
          </p>

          <Link
            to="/restaurant/dishes"
            className="manage-dishes-btn"
          >
            Manage Dishes
          </Link>
        </div>

        {groupedOrders.map((section) => {
          const filteredOrders =
            orders.filter(
              (order) =>
                order.status ===
                section.status
            )

          return (
            <div
              className="orders-section"
              key={section.status}
            >

              <h2 className={section.className}>
                {section.title}
              </h2>

              {filteredOrders.length > 0 ? (
                <div className="table-wrapper">

                  <table className="orders-table">

                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer ID</th>
                        <th>Timestamp</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>

                      {filteredOrders.map(
                        (order) => (
                          <tr key={order.id}>

                            <td>
                              {order.id}
                            </td>

                            <td>
                              {order.userId}
                            </td>

                            <td>
                              {new Date(
                                order.createdAt
                              ).toLocaleString()}
                            </td>

                            <td>
                              <Link
                                to={`/restaurant/order/${order.id}`}
                                className="view-details-btn"
                              >
                                View Details
                              </Link>
                            </td>

                          </tr>
                        )
                      )}

                    </tbody>

                  </table>

                </div>
              ) : (
                <p className="empty-orders">
                  No orders available.
                </p>
              )}

            </div>
          )
        })}

      </div>
    </div>
    </>
  )
}

export default Restaurant_Dashboard