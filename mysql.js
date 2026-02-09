require('dotenv').config()
const mysql = require('mysql2')

const connection = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '1234',
    database: 'ncu'
})

connection.connect((err) => {
    if (err) {
        console.error('ERROR connection to MySQL:', err.stack)
        return
    }
    console.log('Connected to MySQL as id: ' + connection.threadId)
})

module.exports = connection
