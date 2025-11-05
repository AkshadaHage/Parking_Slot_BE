const db = require('../db');

async function addParkingSlot(req, res) {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    console.log("🔐 Received token:", token);

    const { name, availability } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Parking name is required' });
    }

    const result = await db.query(
      'INSERT INTO parking_slots (name, availability) VALUES ($1, $2) RETURNING *',
      [name, availability ?? true]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error adding parking slot:", err);
    res.status(500).json({ error: 'Internal server error' });
  }
}


async function getAllParkingSlots(req, res) {
  try {
    const result = await db.query('SELECT * FROM parking_slots ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function updateAvailability(req, res) {
  try {
    const { id } = req.params;
    const { availability } = req.body;

    const result = await db.query(
      'UPDATE parking_slots SET availability = $1 WHERE id = $2 RETURNING *',
      [availability, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Parking slot not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  addParkingSlot,
  getAllParkingSlots,
  updateAvailability,
};
