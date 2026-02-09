const express = require('express')
const router = express.Router()
const connection = require('./mysql')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const { error } = require('console')

router.get('/list', (req, res) => {
    const sql = "SELECT * FROM online_course"
    connection.query(sql,(err, results) => {
        if (err) {
            console.error(err)
            return res.status(500).json({ message: "Error", error: err })
        }
        res.json(results)
    })
})

router.get('/search/:id', (req, res) => {
    const courseId = req.params.id
    const sql = "SELECT * FROM online_course WHERE course_id = ?"
    connection.query(sql, [courseId], (err, results) => {
        if (err) {
            console.error(err)
            return res.status(500).json({ message: "Server Error", error: err })
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "Course not found" })
        }
        res.json(results[0])
    })
})

router.get('/promote', (req, res) => {
    const sql = "SELECT * FROM online_course WHERE promote = 1"
    connection.query(sql, (err, results) => {
        if (err) {
            console.error(err)
            return res.status(500).json({ message: "Database error", error: err })
        }
        res.json(results)
    })
})

router.post('/create', (req, res) => {
    const { course_id, title, description, duration, lecturer, category, promote, course_image } = req.body
    const sql = `INSERT INTO online_course (course_id, title, description, duration, lecturer, category, promote, course_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    const values = [course_id, title, description, duration, lecturer, category, promote, course_image]
    connection.query(sql, values, (err, result) => {
        if (err) {
            console.error(err)
            return res.status(500).json({result: 0, message: "INSERT ERROR", error: err })
        }
        res.json({result: 1, message: "INSERT OK" })
    });
});

router.put('/update/:id', (req, res) => {
    const courseId = req.params.id
    const { title, description, duration, lecturer, category, promote, course_image } = req.body
    const sql = `UPDATE online_course SET title = ?, description = ?, duration = ?, lecturer = ?, category = ?, promote = ?, course_image = ? WHERE course_id = ?`
    const values = [title, description, duration, lecturer, category, promote, course_image, courseId]
    connection.query(sql, values, (err, result) => {
        if (err) {
            console.error(err)
            return res.status(500).json({result: 0, message: "UPDATE ERROR", error: err })
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({result: 0, message: "NOT FOUND" })
        }
        res.json({result: 1, message: "UPDATE SUCCESS" })
    })
})

router.delete('/delete/:id', (req, res) => {
    const courseId = req.params.id; 
    const sql = "DELETE FROM online_course WHERE course_id = ?"
    connection.query(sql, [courseId], (err, result) => {
        if (err) {
            console.error(err)
            return res.status(500).json({result: 0, message: "DELETE ERROR", error: err })
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({result: 0, message: "NOT FOUND" })
        }
        res.json({result: 1, message: `DELETE SUCCESS` })
    })
})

module.exports = router