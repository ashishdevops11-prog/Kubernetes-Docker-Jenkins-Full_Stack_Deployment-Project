async function GET(url) {
    const response = await fetch('http://localhost:8080' + url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'authorization': localStorage.getItem('token')
    }
  })
  return response.json()
}

export default GET;