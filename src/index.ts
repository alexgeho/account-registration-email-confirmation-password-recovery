import 'dotenv/config'
import express from 'express'
import bodyParser from 'body-parser'
import { authRouter } from './routes/auth/auth-router'
import { usersRouter } from './routes/users/users-router'
import { runDb } from './repositories/db'

const app = express()

app.use(bodyParser.json())

const port = process.env.PORT || 5000

app.use('/users', usersRouter)
app.use('/auth', authRouter)

const startApp = async () => {
    await runDb()
    app.listen(port, () => {
        console.log(`App started: ${port}`)
    })
}

startApp()
