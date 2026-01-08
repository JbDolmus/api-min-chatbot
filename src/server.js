import express from 'express'
import router from './router.js';
import cors from 'cors'

const server = express()

const corsOptions  = {
    origin: function(origin, callback) {
        if (origin === process.env.FRONTEND_URL) {
            callback(null, true)
        } else {
            callback(new Error('Not allowed by CORS'))
        }
    }
}
server.use(cors(corsOptions))

server.use(express.json())
server.use('/api/bot', router)



export default server;