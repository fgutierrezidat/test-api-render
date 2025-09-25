const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("MI API EN RENDER");
});

app.get("/saludo", (req, res) => {
    res.send("DESPLEGANDO MI API SALUDO");
});

app.listen(4600, () => {
    console.log("Corriendo en el puerto 4600");
});

