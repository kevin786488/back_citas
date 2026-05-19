const db = require('../db/connection');

const agendarCita = async (req, res) => {
    const { nombre_paciente, id_medico, fecha, hora } = req.body;

    try {
        await db.query(
            'INSERT INTO citas (nombre_paciente, id_medico, fecha, hora) VALUES (?, ?, ?, ?)',
            [nombre_paciente, id_medico, fecha, hora]
        );
        res.status(201).json({ message: "¡Cita guardada con éxito!" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al guardar en la base de datos" });
    }
};

const getTodasCitas = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT citas.*, medicos.nombre as nombre_medico 
            FROM citas 
            JOIN medicos ON citas.id_medico = medicos.id
            ORDER BY citas.fecha DESC, citas.hora DESC
        `);
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

const eliminarCita = async (req, res) => {
    const { id } = req.params; 
    try {
        await db.query('DELETE FROM citas WHERE id = ?', [id]);
        res.json({ message: "Cita eliminada correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// ==================== FUNCIÓN CON PROCEDIMIENTO ALMACENADO ====================
const buscarCitas = async (req, res) => {
    const { texto } = req.query;

    // Si no hay texto de búsqueda, devuelve todas las citas
    if (!texto || texto.trim() === '') {
        return getTodasCitas(req, res);
    }

    try {
        const [rows] = await db.query('CALL sp_buscar_citas(?)', [texto]);
        res.json(rows[0]); // El procedimiento devuelve el resultado en la primera posición
    } catch (error) {
        console.error("Error en procedimiento almacenado:", error);
        res.status(500).json({ error: "Error al buscar citas" });
    }
};

// ==================== ACTUALIZAR CITA (UPDATE) ====================
const actualizarCita = async (req, res) => {
    const { id } = req.params;
    const { nombre_paciente, fecha, hora } = req.body;

    try {
        await db.query(
            'UPDATE citas SET nombre_paciente = ?, fecha = ?, hora = ? WHERE id = ?',
            [nombre_paciente, fecha, hora, id]
        );
        res.json({ message: "Cita actualizada correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al actualizar la cita" });
    }
};

module.exports = { 
    agendarCita, 
    getTodasCitas, 
    eliminarCita, 
    buscarCitas,
    actualizarCita 
};