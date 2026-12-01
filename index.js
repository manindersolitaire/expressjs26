import express from 'express'
import { searchController, usernameController } from './controller.js'

const app = express()

const PORT = 3000

app.use(express.static('public'))
app.use(express.static('images'))
app.use(express.json())
// const today = new Date().toLocaleString()
// app.use('/welcome',(req, res , next)=>{
//     console.log('A new request received at '+today)
//     next()
// })

// set EJS as the engine view
app.set('view engine' , 'ejs')
// Define a simple route

app.get('/', (req,res)=>{
    const username =  "Maninder Singh"
    res.render('index' , {username})
})

// app.get('/about', (req,res)=>{
//     res.send('Hello from about route')
// })

// app.get('/user/:username', usernameController)

// app.get('/search', searchController)

// app.post('/users', (req,res)=>{
//     const {name , email} = req.body
//     res.json({
//         message : `User ${name} with email ${email} created successfully...`
//     })
// })
// app.put('/users/:id', (req,res)=>{
//     const id = req.params.id
//     const {name , email} = req.body
//     res.json({
//         message : `User ${name} with email ${email} updated successfully with this id ${id}`
//     })
// })
// app.delete('/users/:id', (req,res)=>{
//     const id = req.params.id
    
//     res.json({
//         message : `User deleted successfully with this id ${id}`
//     })
// })


app.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`)
})