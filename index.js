const express = require('express')
const bodyParser = require('body-parser')
const course = require('./course')
const app = express()
const port = 3000;

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))
app.use('/course', course)
app.use('/public', express.static('public'))

app.get('/', (req, res) => {
    res.send('API ของคุณพร้อมใช้งาน')
})

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`)
})
