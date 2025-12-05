import mongoose from "mongoose";


const taskSchema = mongoose.Schema({
    task: {
        type: String,
        minLength: 5,
        required: true
    },
    completed: {
        type: Boolean,
        required: true
    }
}, {
    timestamps: true
})

export const Task = mongoose.model('Task', taskSchema)