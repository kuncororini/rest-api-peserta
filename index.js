const express = require('express')
const pool = require('./db')
require('dotenv').config()

const app = express()
app.use(express.json())

// ==============================
// GET semua peserta
// ==============================
app.get('/api/peserta', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM peserta ORDER BY id_peserta ASC'
    )
    res.json({
      message: 'Berhasil mengambil semua data peserta',
      data: result.rows
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ==============================
// GET peserta by ID
// ==============================
app.get('/api/peserta/:id', async (req, res) => {
  try {
    const { id } = req.params
    const result = await pool.query(
      'SELECT * FROM peserta WHERE id_peserta = $1', [id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Peserta tidak ditemukan' })
    }
    res.json({
      message: 'Berhasil mengambil data peserta',
      data: result.rows[0]
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ==============================
// POST buat peserta baru
// ==============================
app.post('/api/peserta', async (req, res) => {
  try {
    const { nama, email, nomor_telepon, asal_instansi } = req.body
    const result = await pool.query(
      `INSERT INTO peserta (nama, email, nomor_telepon, asal_instansi)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [nama, email, nomor_telepon, asal_instansi]
    )
    res.status(201).json({
      message: 'Peserta berhasil ditambahkan',
      data: result.rows[0]
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ==============================
// PUT update peserta by ID
// ==============================
app.put('/api/peserta/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { nama, email, nomor_telepon, asal_instansi } = req.body
    const result = await pool.query(
      `UPDATE peserta
       SET nama=$1, email=$2, nomor_telepon=$3, asal_instansi=$4
       WHERE id_peserta=$5 RETURNING *`,
      [nama, email, nomor_telepon, asal_instansi, id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Peserta tidak ditemukan' })
    }
    res.json({
      message: 'Data peserta berhasil diupdate',
      data: result.rows[0]
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ==============================
// DELETE peserta by ID
// ==============================
app.delete('/api/peserta/:id', async (req, res) => {
  try {
    const { id } = req.params
    const result = await pool.query(
      'DELETE FROM peserta WHERE id_peserta = $1 RETURNING *', [id]
    )
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Peserta tidak ditemukan' })
    }
    res.json({
      message: 'Peserta berhasil dihapus',
      data: result.rows[0]
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// ==============================
// Jalankan server
// ==============================
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`)
})