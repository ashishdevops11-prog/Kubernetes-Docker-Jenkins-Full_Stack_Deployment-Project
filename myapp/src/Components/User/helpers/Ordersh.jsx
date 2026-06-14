import PUT from '../../../utils/Put';

async function Ordersh(orderId, status, navigate) {
    try {
        const response = await PUT(`/restaurant/order/${orderId}`, { status: status });
        if (response.ok) {
            const result = await response.json();
            alert('Order status updated successfully!');
            navigate('/restaurant/dashboard');
        } else {
            const error = await response.json();
            alert(error.message);
        }
    } catch (error) {
        console.error('Error updating order status:', error);
        alert('An error occurred while updating the order status.');
    }
}

export default Ordersh;