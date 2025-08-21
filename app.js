const express = require('express')
const createError = require('http-errors')

const { returnJson } = require('./my_modules/json_response')
global.returnJson = returnJson

const middleware = require('./middlewares')
const routes = require('./routes')

const app = express();

process.on('unhandledRejection', (reason) => {
    process.exit(1)
})


middleware.global(app);


routes(app)

app.use((req, res, next) => {
    next(createError(404));
})

//الاخطاء التي لم يتم معالجتها
app.use((error, req, res, next) => {
    console.log(error)
    returnJson(res,error.statusCode,false,error.message,"");
})


module.exports = app