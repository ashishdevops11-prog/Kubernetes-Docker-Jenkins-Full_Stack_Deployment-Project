import { useNavigate } from "react-router-dom"
import { useState } from "react"
import AddDishh from "./helpers/AddDishh"
import "./Restaurant_AddDish.css"
import RestaurantNavbar from "./RestaurantNavbar"

function Restaurant_AddDish() {
  const navigate = useNavigate()

  const [dishname, setDishname] = useState("")
  const [dishprice, setDishprice] = useState("")
  const [dishdescription, setDishdescription] =
    useState("")
  const [dishorigin, setDishorigin] =
    useState("vegetarian")

  return (
    <>
    <RestaurantNavbar />
    <div className="add-dish-page">
      <div className="add-dish-container">

        <h1>Add New Dish</h1>

        <p>
          Create a delicious item for your
          menu
        </p>

        <div className="form-card">

          <div className="input-group">
            <label>Dish Name</label>

            <input
              type="text"
              value={dishname}
              onChange={(e) =>
                setDishname(e.target.value)
              }
              placeholder="Enter dish name"
            />
          </div>

          <div className="input-group">
            <label>Dish Price</label>

            <input
              type="number"
              value={dishprice}
              onChange={(e) =>
                setDishprice(e.target.value)
              }
              min="0"
              max="1000"
              placeholder="Enter price"
            />
          </div>

          <div className="input-group">
            <label>Dish Description</label>

            <textarea
              value={dishdescription}
              onChange={(e) =>
                setDishdescription(
                  e.target.value
                )
              }
              placeholder="Enter description"
            />
          </div>

          <div className="input-group">
            <label>Dish Origin</label>

            <select
              value={dishorigin}
              onChange={(e) =>
                setDishorigin(
                  e.target.value
                )
              }
            >
              <option value="vegetarian">
                Vegetarian
              </option>

              <option value="non-vegetarian">
                Non-Vegetarian
              </option>

              <option value="vegan">
                Vegan
              </option>

              <option value="egg">
                Egg
              </option>
            </select>

          </div>

          <button
            className="submit-btn"
            onClick={() =>
              AddDishh(
                dishname,
                dishprice,
                dishdescription,
                dishorigin,
                navigate
              )
            }
          >
            Add Dish
          </button>

        </div>

      </div>
    </div>
    </>
  )
}

export default Restaurant_AddDish