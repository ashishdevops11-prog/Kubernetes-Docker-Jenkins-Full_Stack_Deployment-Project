async function POST(url, body) {
  try{
    const response = await fetch('http://localhost:5000' + url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  })
    return response
  } catch (error) {
    console.error('An error occurred during POST request:', error);
    throw error; // Rethrow the error to be handled by the caller
  }
}

export default POST;