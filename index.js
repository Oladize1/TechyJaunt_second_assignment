import express from 'express'
import dotenv from 'dotenv'
import morgan from 'morgan'
dotenv.config()

import { connectDB } from './Config/connectDB.js'

import { taskRouter } from './Routes/task.routes.js'

const PORT = process.env.PORT
const app = express()

app.use(express.json())
app.use(morgan('dev'))

app.use('api/tasks', taskRouter)

app.get('/test', (req, res) => {
    res.send('testing endpoints')
})

const startApp = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        app.listen(PORT, ()=>{
            console.log(`server listening on PORT ${PORT}`);
        })
    } catch (error) {
        console.log(error);
    }
}


startApp()