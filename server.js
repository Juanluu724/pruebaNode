// Importar el módulo de Express
import express from "express";
import corts from "cors";
// Crear una instancia de la aplicación Express
const app = express();
// Middleware para poder procesar datos en formato JSON
app.use(express.json());
//app.use(cors());
// Definir una ruta básica (endpoint) de prueba
app.get("/", (req, res) => {
    res.send("servidor iniciado");
});
app.get("/hola", (req, res) => {
    res.send("¡Hola, Juan !");
});
// Respuesta con JSON
app.get('/usuario', (req, res) => {
    const usuario = { id: 1, nombre: 'Carlos', rol: 'admin' };
    res.json(usuario);
});
//http://localhost:3000/buscar?nombre=Juan&edad=30
app.get('/buscar', (req, res) => {
    const nombre = req.query.nombre;
    const edad = req.query.edad;
    res.send(`Buscando usuario: ${nombre}, edad: ${edad}`);
});


// Definir el puerto donde escuchará el servidor
const PORT = 3000;
// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
    console.log(`✅ Servidor escuchando en http://localhost:${PORT}`);
});