function PUT(url, data) {
  return fetch('http://localhost:8080' + url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'authorization': localStorage.getItem('token')
    },
    body: JSON.stringify(data)
  });
}

export default PUT;