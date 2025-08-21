const express = require('express')

module.exports = {

    global: (app) => {
        app.use((req, res, next) => {
            next();
        })
        app.use(express.json());//بحول الjson لاوبجيكت جافاسكريبت  
        //بسمح باستقبال جيسون بالطلبات
    },

    auth: require('./auth')
}