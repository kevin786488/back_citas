const express = require('express');
const router = express.Router();

// Importamos todas las funciones del controlador
const { 
    agendarCita, 
    getTodasCitas, 
    eliminarCita, 
    buscarCitas,
    actualizarCita 
} = require('../controllers/citasController');

// ==================== RUTAS ====================

router.post('/agendar', agendarCita);           // Crear cita
router.get('/historial', getTodasCitas);        // Leer todas las citas
router.get('/buscar', buscarCitas);             // Buscar con procedimiento almacenado
router.put('/:id', actualizarCita);             // Actualizar cita (Editar)
router.delete('/:id', eliminarCita);            // Eliminar cita

module.exports = router;