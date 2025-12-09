const Router = require('express').Router()

const UserController = require('../controllers/UserController')

Router.post('/register', UserController.register)

module.exports = Router