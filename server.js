const express = require ('express')

const {
    taskRouter
} = require('./routes/tasks')

const app = express()
app.use(express.json())

app.use('/task', taskRouter)

app.get('/', (req, res) => {
    res.send('hello world')
})

app.listen(3000, () => {
    console.log('servidor escuchando al puerto 3000')
})