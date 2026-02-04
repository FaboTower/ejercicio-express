const express = require('express');
const app = express();
const PORT = 3000;

const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

function randomNumber(min, max){
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function randomWord(minLen = 3, maxLen = 10){
    const letter = 'abcdefghijklmnñopqrstuvwxyz';
    const len = randomNumber(minLen, maxLen);
    let word = "";
    for(let i =0; i < len; i++){
        word += letter[randomNumber(0, letter.length - 1)];
    }
    return word;
}

app.get('/users', (req, res) => {
    const fecha = new Date();
    const dayName = days[fecha.getDay()];
    const dayNumber = fecha.getDate();
    const monthNumber = fecha.getMonth();
    const year = fecha.getFullYear();
    const hour = fecha.getHours();
    const minutes = fecha.getMinutes();
    const seconds = fecha.getSeconds();

    res.type("html").send(`<!doctype html>
    <html lang="es">
    <head>
        <meta charset="utf-8">
        <title>Ejemplo Nodejs</title>
    </head>
    <body>
        <h1>Fecha y Hora del Servidor</h1>
        <p><strong>Día:</strong> ${dayName}</p>
        <p><strong>Número:</strong> ${dayNumber}</p>
        <p><strong>Mes:</strong> ${monthNumber}</p>
        <p><strong>año:</strong> ${year}</p>
        <p><strong>hora:</strong> ${hour}</p>
        <p><strong>minutos:</strong> ${minutes}</p>
        <p><strong>segundos:</strong> ${seconds}</p>
    </body>
    </html>`);
})

app.get('/producrts',(req, res) => {
    const palabra = randomWord(3, 10);
            res.type("html").send(`<!doctype html>
            <html lang="es">
            <head>
                <meta charset="utf-8">
                <title>Ejemplo Nodejs</title>
            </head>
            <body>
                <h1>Respuesta Aleatoria</h1>
                <p><strong>Palabra aleatoria:</strong> ${palabra}</p>
            </body>
            </html>`);
})

app.put('/random-data', (req, res) => {
    const numero = randomNumber(10, 50000);
            res.type("html").send(`<!doctype html>
            <html lang="es">
            <head>
                <meta charset="utf-8">
                <title>Ejemplo Nodejs</title>
            </head>
            <body>
                <h1>Respuesta Aleatoria</h1>
                <p><strong>Número aleatorio:</strong> ${numero}</p>
            </body>
            </html>`);
})

app.all('/random-data', (req, res) => {
    res.status(501).type("text").send(`Aún no estoy preparado para responder al método ${req.method}`);
})

app.use((req, res) => {
    res.status(404).type('text').send("404 - Ruta no encontrada");
})



app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
})