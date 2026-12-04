import express from 'express'
import { searchController, usernameController } from './controller.js'
import multer from 'multer'
import connectDB from './config/db.js'
const storage = multer.diskStorage({
    destination : 'uploads',
    filename : (req,file,cb)=>{
        cb(null, file.fieldname+'_'+Date.now()+file.originalname)
    }
})

const app = express()
const upload =  multer(
    {
        storage,
        limits : {
            fileSize : 1024000
        }
    
    })
const PORT = 3000
connectDB()
app.use(express.static('public'))
app.use(express.static('images'))
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(upload.single('image'))
// const today = new Date().toLocaleString()
// app.use('/welcome',(req, res , next)=>{
//     console.log('A new request received at '+today)
//     next()
// })

// set EJS as the engine view
// app.set('view engine' , 'ejs')
// Define a simple route

// app.get('/', (req,res)=>{
//     const username =  "Maninder Singh"
//     res.render('index' , {username})
// })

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

app.get('/', (req,res)=>{
    res.send('Server running')
})

app.post('/form' , (req,res)=>{
    console.log(req.body)
    console.log(req.file)
    res.send('Form Received..')
})



app.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`)
})