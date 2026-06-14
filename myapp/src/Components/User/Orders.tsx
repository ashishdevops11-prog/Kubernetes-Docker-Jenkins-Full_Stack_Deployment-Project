import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import GET from "../../utils/Get"
import "./User_Orders.css"
import UserNavbar from "./UserNavbar"

function User_Orders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const data = await GET('/orders')

      data.orders.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )

      setOrders(data.orders)

      console.log('Dashboard data:', data)
    }

    fetchData()
  }, [])

  return (
    <>
    <UserNavbar />
    <div className="orders-page">
      <div className="orders-container">

        <div className="orders-header">
          <h1>My Orders</h1>

          <p>
            View and track all your recent
            orders
          </p>
        </div>

        <div className="orders-table-wrapper">

          {orders.length > 0 ? (
            <table className="orders-table">
              
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer ID</th>
                  <th>Timestamp</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    
                    <td>{order.id}</td>

                    <td>{order.userId}</td>

                    <td>
                      {new Date(
                        order.createdAt
                      ).toLocaleString()}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${order.status.toLowerCase()}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td>
                      <Link
                        to={`/user/order/${order.id}`}
                        className="details-btn"
                      >
                        View Details
                      </Link>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          ) : (
            <p className="empty-orders">
              No orders found.
            </p>
          )}

        </div>
      </div>
    </div>
    </>
  )
}

export default User_Orders