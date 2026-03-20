// 📦 Importar app
import app from "./app";

// 📊 Puerto
const PORT: number = Number(process.env.PORT) || 3000;

// 📱 Ruta inicial
app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente');
});

// 📡 Escuchar
app.listen(PORT, '0.0.0.0', () => {
  console.log(`😁 Servidor corriendo en http://localhost:${PORT}`);
});
