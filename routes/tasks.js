const express = require('express')
const taskRouter = express.Router();

const {
    createNewTaskController,
    getAllTasksController,
    getATaskByIdController
} = require('../controller/tasksController')


taskRouter.post('/create', createNewTaskController)

taskRouter.get('/getAll', getAllTasksController)

taskRouter.get('/get/:id', getATaskByIdController)


module.exports = {
    taskRouter
}