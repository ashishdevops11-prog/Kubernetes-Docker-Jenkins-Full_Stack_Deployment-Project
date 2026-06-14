async function TOKEN_POST(url, body) {
  try{
    const response = await fetch('http://localhost:8080' + url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'authorization': localStorage.getItem('token') // Include the token in the Authorization header if it exists
    },
    body: JSON.stringify(body)
  })
    return response
  } catch (error) {
    console.error('An error occurred during POST request:', error);
    throw error; // Rethrow the error to be handled by the caller
  }
}

export default TOKEN_POST;