async function DELETE(url, body) {
    const response = await fetch('http://localhost:8080' + url, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });
    return response.json();
}

export default DELETE;