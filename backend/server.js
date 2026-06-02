const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const filePath = "./mascotas.json";

// leer datos
const readData = () => {
  return JSON.parse(fs.readFileSync(filePath));
};

// guardar datos
const saveData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

app.get("/", (req, res) => {
  res.send("🐶 API Registro de Mascotas funcionando");
});

app.get("/mascotas", (req, res) => {
  const data = readData();
  res.json(data);
});

app.get("/mascotas/nombre/:nombre", (req, res) => {
  const data = readData();
  const mascota = data.find(m => m.nombre === req.params.nombre);
        if (!mascota) {
          return res.status(404).json({ error: "Mascota no encontrada" });
  }
         res.json(mascota);
});

app.get("/mascotas/rut/:rut", (req, res) => {
    const data = readData();
    const resultado = data.filter(m => m.rut === req.params.rut);
         if (resultado.length === 0) {
        return res.status(404).json({ error: "No hay mascotas para ese RUT" });
  }
        res.json(resultado);
});

app.post("/mascotas", (req, res) => {
  const data = readData();
    const nuevaMascota = req.body;
     data.push(nuevaMascota);
     saveData(data);
         res.json({ mensaje: "Mascota agregada", nuevaMascota });
});

app.delete("/mascotas/nombre/:nombre", (req, res) => {
  let data = readData();
    data = data.filter(m => m.nombre !== req.params.nombre);
      saveData(data);
          res.json({ mensaje: "Mascota eliminada por nombre" });
});

app.delete("/mascotas/rut/:rut", (req, res) => {
  let data = readData();
        data = data.filter(m => m.rut !== req.params.rut);
            saveData(data);
              res.json({ mensaje: "Mascotas eliminadas por RUT" });
});

app.listen(PORT, () => {
  console.log(`Servidor inicializado en http://localhost:${PORT}`);
});