const express = require("express")
const app = express()

app.use(express.json())

let books = []
let id = 1


// GET semua buku
app.get("/books", async (req,res)=>{
 try{

  res.status(200).json(books)

 }catch(err){

  res.status(500).json({message:"Server error"})

 }
})


// POST tambah buku
app.post("/books", async (req,res)=>{

 try{

  const {title,author,genre,year,stock} = req.body

  if(!title || !author || !genre || !year || !stock){
   return res.status(400).json({
    message:"Semua field wajib diisi"
   })
  }

  const book={
   id:id++,
   title,
   author,
   genre,
   year,
   stock
  }

  books.push(book)

  res.status(201).json({
   message:"Buku berhasil ditambahkan",
   data:book
  })

 }catch(err){

  res.status(500).json({
   message:"Terjadi error"
  })

 }

})


// PUT edit buku
app.put("/books/:id", async (req,res)=>{

 try{

  const book = books.find(b => b.id == req.params.id)

  if(!book){
   return res.status(404).json({
    message:"Buku tidak ditemukan"
   })
  }

  const {title,author,genre,year,stock} = req.body

  book.title = title
  book.author = author
  book.genre = genre
  book.year = year
  book.stock = stock

  res.status(200).json({
   message:"Buku berhasil diupdate",
   data:book
  })

 }catch(err){

  res.status(500).json({
   message:"Server error"
  })

 }

})


// DELETE buku
app.delete("/books/:id", async (req,res)=>{

 try{

  const index = books.findIndex(b => b.id == req.params.id)

  if(index === -1){
   return res.status(404).json({
    message:"Buku tidak ditemukan"
   })
  }

  books.splice(index,1)

  res.status(200).json({
   message:"Buku berhasil dihapus"
  })

 }catch(err){

  res.status(500).json({
   message:"Server error"
  })

 }

})


app.listen(3000,()=>{
 console.log("Server running on port 3000")
})