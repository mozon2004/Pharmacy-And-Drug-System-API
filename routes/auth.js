const { Router } = require('express')
const { authController } = require('../controllers')
const {auth} = require('../middlewares')

const router = Router()

router
      .post('/login', authController.login)
      .post('/logout',auth,authController.logout)

module.exports = router;