/*TASK3
Create a REST API to Manage a List of Books Using Node.js and Express.
Build simple REST API endpoints for CRUD operations on books (no database
needed, store in memory).*/

import express, { json } from 'express';
const app = express();
const PORT = 3000;

app.use(json());

// In-memory storage for books
let books = [];
let currentId = 1;
 
//CRUD OPERATION 
// CREATE(POST), READ(GET) ,UPDATE(PUT), DELETE

// CREATE (app.post)
app.post('/books', (req, res) => {
    const { title, author } = req.body;
    if (!title || !author) {
        return res.status(400).json({ message: "Title and author" });
    }

    const newBook = {
        id: currentId++,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

// GET all books
app.get('/books', (req, res) => {
    res.json(books);
});

// READ (app.get)
app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
});

// UPDATE (app.put)
app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const { title, author } = req.body;
    if (title) book.title = title;
    if (author) book.author = author;

    res.json(book);
});

// DELETE (app.delete)
app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === id);
    if (index === -1) return res.status(404).json({ message: "Book not found" });

    books.splice(index, 1);
    res.status(204).send(); // No content
});

app.listen(PORT, () => {
    console.log(`Book API is running at http://localhost:${PORT}`);
});

//when route is defined 
/*app.get('/', (req, res) => {
    res.send(' Hii, Welcome to the Rest Book API!');
});*/
