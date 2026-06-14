import POST from "../../../utils/POST.jsx";

async function SignUp(name, email, password, address,role, navigate) {
        // Handle login logic here
    try{
        const response = await POST('/signup', { name: name, email: email, password: password, address: address, role: role })
        if(response.ok){
            const result = await response.json();
            // Handle successful signup, e.g., redirect to login page or show success message
            alert('Signup successful! Please log in.');
            navigate('/'); 
        } else {
            // Handle signup error, e.g., show error message
            const error = await response.json();
            alert(error.message);
        }
    } catch (error) {
        console.error('An error occurred during signup:', error);
    }
}

export default SignUp