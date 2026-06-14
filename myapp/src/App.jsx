import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './Components/Login/Login'
import SignUp from './Components/SignUp/SignUp'
import User_Dashboard from './Components/User/Dashboard'
import Restaurant_Dashboard from './Components/Restaurant/Dashboard'
import Restaurant_Dishes from './Components/Restaurant/Dishes'
import Restaurant_AddDish from './Components/Restaurant/AddDish'
import User_Dishes from './Components/User/Dishes'
import Restaurant_Order from './Components/Restaurant/Orders'
import User_Orders from './Components/User/Orders'
import User_Order_Details from './Components/User/OrderDetails'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/user/dashboard" element={<User_Dashboard />} />
          <Route path="/restaurant/dashboard" element={<Restaurant_Dashboard />} />
          <Route path="/restaurant/dishes" element={<Restaurant_Dishes />} />
          <Route path="/restaurant/add_dish" element={<Restaurant_AddDish />} />
          <Route path="/user/restaurant/:id" element={<User_Dishes />} />
          <Route path="/restaurant/order/:id" element={<Restaurant_Order />} />
          <Route path="/user/orders" element={<User_Orders />} />
          <Route path="/user/order/:id" element={<User_Order_Details />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
