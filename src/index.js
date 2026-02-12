const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); // 👈 ESTA LINEA ES LA CLAVE
app.use(express.json());

app.post("/api/operacion", (req, res) => {
    const { a, b, operacion } = req.body;

    let resultado;

    switch (operacion) {
        case "suma":
            resultado = a + b;
            break;
        case "resta":
            resultado = a - b;
            break;
        case "multiplicacion":
            resultado = a * b;
            break;
        case "division":
            if (b === 0) {
                return res.status(400).json({ error: "No se puede dividir entre 0" });
            }
            resultado = a / b;
            break;
        default:
            return res.status(400).json({ error: "Operación no válida" });
    }

    res.json({ resultado });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor activo en puerto ${PORT}`);
});