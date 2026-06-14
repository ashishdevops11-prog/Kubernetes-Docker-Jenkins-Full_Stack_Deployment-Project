import TOKEN_POST from "../../../utils/TokenPost";
async function Dishesh(body,id, navigate=null){
    try{
        const response =await TOKEN_POST(`/user/restaurant/${id}/orders`, body)
        if(response.ok){
            const result = await response.json();
            alert('Order placed successfully!');
            navigate('/user/dashboard');
        } else {
            const error = await response.json();
            alert(error.message);
        }
    } catch (error) {
        console.error('Error fetching dishes:', error);
    }
}

export default Dishesh;