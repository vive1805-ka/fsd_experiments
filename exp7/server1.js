const express = require('express');
const app = express();

app.use(express.json());

let books = [
    { id: 1, title: "Java Programming", author: "James Gosling" },
    { id: 2, title: "Python Basics", author: "Guido van Rossum" }
];


app.get('/books', (req, res) => {
    res.json(books);
});

app.post('/books', (req, res) => {
    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author
    };

    books.push(newBook);
    res.json(newBook);
});


app.put('/books/:id', (req, res) => {
    const book = books.find(b => b.id == req.params.id);

    if (!book) {
        return res.send("Book not found");
    }

    book.title = req.body.title;
    book.author = req.body.author;

    res.json(book);
});


app.delete('/books/:id', (req, res) => {
    books = books.filter(b => b.id != req.params.id);
    res.send("Book deleted");
});

app.listen(3000, () => {
    console.log("Library API running on port 3000");
});