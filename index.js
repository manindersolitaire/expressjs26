import express from 'express'
import { searchController, usernameController } from './controller.js'

const app = express()

const PORT = 3000

app.use(express.json())

// Define a simple route

app.get('/', (req,res)=>{
    res.send("Hello, Everyone")
})

app.get('/about', (req,res)=>{
    res.send('Hello from about route')
})

app.get('/user/:username', usernameController)

app.get('/search', searchController)

app.post('/users', (req,res)=>{
    const {name , email} = req.body
    res.json({
        message : `User ${name} with email ${email} created successfully...`
    })
})
app.put('/users/:id', (req,res)=>{
    const id = req.params.id
    const {name , email} = req.body
    res.json({
        message : `User ${name} with email ${email} updated successfully with this id ${id}`
    })
})
app.delete('/users/:id', (req,res)=>{
    const id = req.params.id
    
    res.json({
        message : `User deleted successfully with this id ${id}`
    })
})


app.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`)
})