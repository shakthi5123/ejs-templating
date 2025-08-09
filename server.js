import express from "express"
import bodyParser from "body-parser"

const app = express()

// Middleware
app.use(bodyParser.urlencoded({extended: true}))
app.use(express.static("public"))

// Set EJS as templating engine
app.set("view engine", "ejs");

let movies = [
  { id: 1, title: "Inception", rating: 9 },
  { id: 2, title: "Interstellar", rating: 8.5 },
  { id: 3, title: "The Dark Knight", rating: 9.1 }
];

// Home page (list movies)
app.get("/", (req, res) => {
    res.render("index", {moviesList: movies})
})

// View single movie
app.get("/movie/:id", (req, res) => {
    const movie = movies.find(m => m.id == req.params.id)
    if(!movie) return res.status(404).send("Movie not found");
    res.render("movie", {movie})
})

// Add movie
app.post("/add", (req, res) => {
    const newMovie = {
        id: Date.now(),
        title: req.body.title,
        rating: parseFloat(req.body.rating)
    }
    movies.push(newMovie);
    res.redirect("/")
})

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));