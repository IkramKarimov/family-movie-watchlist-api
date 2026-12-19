import express from 'express'
import {
  getWatchlist,
  addMovie,
  updateMovie,
  deleteMovie,
} from '../utils/db.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorizeModification } from '../middleware/authorize.js'

const router = express.Router()

router.get('/:userId', authenticate, (req, res) => {
  const userWatchlist = getWatchlist(Number(req.params.userId))

  if (!userWatchlist) {
    return res.status(404).json({ message: 'User watchlist is empty.' })
  }
  return res.json({ userWatchlist })
})

router.post(
  '/:userId/movies',
  authenticate,
  authorizeModification,
  (req, res) => {
    const movieData = {
      title: req.body.title,
      genre: req.body.genre,
    }

    const newMovie = addMovie(Number(req.params.userId), movieData)
    if (newMovie) {
      return res.status(201).json({ newMovie })
    }

    return res.status(404).json({ message: 'Cannot add movie.' })
  },
)

router.put(
  '/:userId/movies/:movieId',
  authenticate,
  authorizeModification,
  (req, res) => {
    const updatedMovie = updateMovie(
      Number(req.params.userId),
      Number(req.params.movieId),
      req.body,
    )
    if (updatedMovie) {
      return res.status(200).json({ updatedMovie })
    }
    return res.status(404).json({ message: 'Cannot update movie' })
  },
)

router.delete(
  '/:userId/movies/:movieId',
  authenticate,
  authorizeModification,
  (req, res) => {
    const isDeleted = deleteMovie(
      Number(req.params.userId),
      Number(req.params.movieId),
    )
    if (isDeleted) {
      return res.status(200).json({ message: 'Movie deleted successfully.' })
    }
    return res.status(404).json({ message: 'Cannot delete movie' })
  },
)

export default router
