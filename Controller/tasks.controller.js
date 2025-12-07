import { Task } from "../Models/Task.js"

export const getAllTasks = async (req, res) => {
    try {
        const allTasks = await Task.find()
        return res.status(200).json(allTasks)
    } catch (error) {
        console.log(error)
        return res.status(500).json('Internal Server Error')
    }
}

export const getSingleTask = async (req, res) => {
    try {
        const {id} = req.params
        const task = await Task.findById(id)
        if (!task) {
            return res.status(400).json('Task not found')
        }
        return res.status(200).json(task)

    } catch (error) {
       console.log(error)
       return res.status(500).json('Internal Server Error')
    }
} 

export const createTask = async (req, res) => {
    try {
        const {task, completed} = req.body
        if (!task) {
            return res.status(400).json("task status field Required")
        }
        if (task.trim().length <= 4) {
            return res.status(400).json('task must be at least 5 characters long')
        }
        const newTask = new Task({
            task,
            completed: completed ? completed : false
        })
        await newTask.save()
        return res.status(201).json('Task created successfully')
    } catch (error) {
        console.log(error)
        return res.status(500).json('Internal Server Error')
    }
}

export const editTask = async (req, res) => {
    try {
        const {id} = req.params
        const {task, completed} = req.body
        const taskExist = await Task.findById(id)
        if (!taskExist) {
            return res.status(400).json('Task not found')
        }
        const editedTask = await Task.findByIdAndUpdate(id, {task, completed}, {new: true})
        return res.status(200).json(editedTask)
    } catch (error) {
       console.log(error)
       return res.status(500).json('Internal Server Error') 
    }
}

export const deleteTask = async (req, res) => {
    try {
        const {id} = req.params
        const taskExist = await Task.findById(id)
        if (!taskExist) {
            return res.status(400).json('Task not found')
        }
        await Task.findByIdAndDelete(id)
        return res.status(200).json("Task deleted successfully")

    } catch (error) {
       console.log(error)
       return res.status(500).json('Internal Server Error')
    }
}