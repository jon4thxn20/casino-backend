const express = require('express');
const cors = require('cors');
const path = require('path'); // Esta es la línea que te faltaba
const app = express();

app.use(cors());
app.use(express.json());

// Servir archivos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

let usuariosGlobales = []; 

// RUTA LOGIN
app.post('/api/login', (req, res) => {
    const { nombre } = req.body;
    let user = usuariosGlobales.find(u => u.nombre === nombre);
    if (!user) {
        user = { nombre, saldo: 1000, status: "Activo", registro: new Date().toLocaleTimeString() };
        usuariosGlobales.push(user);
    }
    console.log("👤 Usuario entró:", nombre);
    res.json(user);
});

// RUTA OBTENER USUARIOS
app.get('/api/admin/usuarios', (req, res) => {
    res.json(usuariosGlobales);
});

// RUTA GESTIONAR DINERO (La que necesitas)
app.post('/api/admin/modificar-saldo', (req, res) => {
    const { nombre, nuevoSaldo } = req.body;
    let user = usuariosGlobales.find(u => u.nombre === nombre);
    if (user) {
        user.saldo = parseInt(nuevoSaldo);
        console.log(`💰 Saldo de ${nombre} cambiado a $${user.saldo}`);
        res.json({ success: true });
    } else {
        res.status(404).json({ error: "Usuario no encontrado" });
    }
});

app.listen(3000, () => console.log("🚀 Servidor JUAN PI activo en http://localhost:3000"));

// RUTA: Modificar Saldo
// --- RUTAS DE ADMINISTRACIÓN ---

// 1. Modificar Saldo
// --- RUTAS DE ADMINISTRACIÓN CORREGIDAS ---


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});

// 1. Modificar Saldo
app.post('/api/admin/modificar-saldo', (req, res) => {
    const { nombre, nuevoSaldo } = req.body;
    let user = usuariosGlobales.find(u => u.nombre === nombre);
    
    if (user) {
        // Convertimos a número por si acaso llega como texto
        user.saldo = parseInt(nuevoSaldo) || 0; 
        console.log(`💰 Saldo de ${nombre} cambiado a: ${user.saldo}`);
        return res.json({ success: true, saldo: user.saldo });
    }
    res.status(404).json({ error: "Usuario no encontrado" });
});

// 2. Cambiar Estado (Ban/Activar)
app.post('/api/admin/cambiar-estado', (req, res) => {
    const { nombre } = req.body;
    let user = usuariosGlobales.find(u => u.nombre === nombre);
    
    if (user) {
        user.status = (user.status === "Baneado") ? "Activo" : "Baneado";
        console.log(`🚫 Estado de ${nombre} ahora es: ${user.status}`);
        return res.json({ success: true, nuevoEstado: user.status });
    }
    res.status(404).json({ error: "Usuario no encontrado" });
});
// RUTA: Cambiar Estado (Banear/Activar)
app.post('/api/admin/cambiar-estado', (req, res) => {
    const { nombre } = req.body;
    let user = usuariosGlobales.find(u => u.nombre === nombre);
    if (user) {
        user.status = user.status === "Baneado" ? "Activo" : "Baneado";
        res.json({ success: true, nuevoEstado: user.status });
    } else {
        res.status(404).json({ error: "No encontrado" });
    }
});

// RUTA: Eliminar Usuario
app.post('/api/admin/eliminar', (req, res) => {
    const { nombre } = req.body;
    usuariosGlobales = usuariosGlobales.filter(u => u.nombre !== nombre);
    res.json({ success: true });
});