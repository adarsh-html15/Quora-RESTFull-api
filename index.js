const express = require('express');
const app = express()
const port = 3000
const path = require('path')
const { v4: uuidv4 } = require('uuid')

app.use(express.json())
app.use(express.urlencoded({ extended: true })); 

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))

let posts = [
  {
    id: uuidv4(),
    "username": "Adarsh maurya",
    "content": "hard core coder"
  },
  {
    id: uuidv4(),
    "username": "Aakansha maurya",
    "content": "richness"
  },
  {
    id: uuidv4(),
    "username": "jamson",
    "content": "hard core wine"
  },
]

app.get('/posts', (req, res) => {
  res.render('index.ejs', {posts})
})

app.get('/posts/new',(req, res)=>{
    res.render("form.ejs")
})

app.get('/posts/:id', (req, res) => {
  const post = posts.find((post) => post.id === req.params.id)
  if (!post) {
    return res.status(404).send('Post not found')
  }
  res.render('post.ejs', { post })
})

 app.post('/posts',(req, res)=>{
  let {username, content} = req.body
  posts.unshift({ id: uuidv4(), username, content })
  res.redirect('/posts')
  
 })
app.listen(port, () => {
  console.log(`Example app listening on port http://127.0.0.1:${port}`)
})
