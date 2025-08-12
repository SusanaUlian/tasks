const { PrismaClient } = require('../generated/prisma')

const prisma = new PrismaClient()


async function createNewTask(title, description, status, updatedAt) {
    try { 
        if(!title || title.length < 3){
           throw new Error('The title must have at least 3 characters')
        }
        const createTask = await prisma.tasks.create({
            data: {
                title,
                description,
                status,
                updatedAt
            }
        })
        return createTask
    } catch(error) {
     throw new Error(error)
    }
}

async function getAllTasks(){
    try {
        const getTasks = await prisma.tasks.findMany()
        return getTasks
    } catch (error) {
        throw new Error(error)
    }
}

async function getATaskById(id){
    try{
        const updateATask = await prisma.tasks.findUnique({
            where: {
                id
            }
        })
        return updateATask
    } catch(error) {
        throw new Error(error)
    }
}


module.exports = {
    createNewTask,
    getAllTasks,
    getATaskById
}