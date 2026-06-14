import TOKEN_POST from "../../../utils/TokenPost";
async function AddDishh(dishname, dishprice, dishdescription, dishorigin, navigate=null) {
    try{
        const dishData = {
            name: dishname,
            price: dishprice,
            description: dishdescription,
            origin: dishorigin
        }
        const response =await TOKEN_POST('/restaurant/dish', dishData)
        console.log('Response from server:', response);
        if(response.ok){
            const result = await response.json();
            alert('Dish added successfully!');
            if(navigate){
                navigate('/restaurant/dishes');
            }
        } else {
            const error = await response.json();
            alert(error.message);
        }
    } catch (error) {
       console.error('Error adding dish:', error);
        alert('An error occurred while adding the dish.');
    }
}
export default AddDishh;