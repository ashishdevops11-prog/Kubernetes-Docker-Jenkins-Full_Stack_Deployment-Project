import POST from "../../../utils/POST";

async function Loginh(email, password, navigate) {
        // Handle login logic here
        const response = await POST('/login', { email: email, password: password })
        if(response.ok){
            const result = await response.json();
            // Handle successful login, e.g., redirect to dashboard or show success message
            localStorage.setItem('token', result.token); // Store the authentication token in local storage
            alert('Login successful!');
            if(result.role === 'RESTAURANT') {
                navigate('/restaurant/dashboard');
            } else if(result.role === 'USER') {
                navigate('/user/dashboard');
            }
        } else {
            // Handle login error, e.g., show error message
            const error = await response.json();
            alert(error.message);
        }
    /*} catch (error) {
        console.error('An error occurred during login:', error);
    }*/
}

export default Loginh;