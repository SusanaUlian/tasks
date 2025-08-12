const { 
    createNewTask,
    getAllTasks,
    getATaskById
} = require('../infrastructure/tasksRepository')

const createNewTaskController = async (req, res) => {
    try {
        const { title, description, status, updatedAt } = req.body
        const createTask = await createNewTask(
            title,
            description, 
            status,
            updatedAt
    )
    res.send(createTask)
    } catch(error){
        console.log(error)
        res.status(500).send(error)
    }
}

const getAllTasksController = async (req, res) => {
    try {
        const getAll = await getAllTasks()
        res.send(getAll)
    } catch(error){
        console.log(error)
        res.status(500).send(error)
    }
}

const getATaskByIdController = async (req, res) => {
    try {
        const { id } = req.params
        const updateATask = await getATaskById(id)
        res.send(updateATask) 
    } catch(error) {
        console.log(error)
        res.status(500).send(error)
    }
}


module.exports = {
    createNewTaskController,
    getAllTasksController,
    getATaskByIdController
}