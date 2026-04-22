var express = require('express');
var router = express.Router();
const TMDB_API_KEY = process.env.TMDB_API_KEY;

/*router.get('/movies', (req, res) => {
  fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}`)
  .then(response => response.json())
  .then(data => {
    res.json({movies: [data.results]})
  })
});
*/


router.get('/movies', (req, res) => {
  fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}`)
  .then(response => response.json())
  .then(data => {
    const movies = data.results.map(movie => ({ 
        "title": movie.title,
        "poster_path": movie.poster_path,
        "vote_average": movie.vote_average,
        "vote_count": movie.vote_count,
        "overview": movie.overview
     }));
    res.json({movies})
});
})


module.exports = router;
