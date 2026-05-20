async function sendRequest() {
    const username = document.querySelector('#usernameInput').value.trim();
    try {
        // Добавляем полный адрес http://127.0.0.1:5000, чтобы связать с Flask
        const response = await fetch(`http://127.0.0.1:5000/hello?username=${encodeURIComponent(username)}`);
        const data = await response.json();
        document.querySelector('#response').innerText = data.message;
    } catch (err) {
        console.error("Ошибка:", err);
    }
}