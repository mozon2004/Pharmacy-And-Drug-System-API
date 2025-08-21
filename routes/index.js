const authRouter = require('./auth');
const pharmacyRouter = require('./pharmacies');
const drugRouter = require('./drugs');
const alternativeDrugRouter = require('./alternativeDrugs');


module.exports=(app)=>{
     app.get('/', (req, res, next) => {
        res.status(200).json({
            status: true,
            message: null,
        })
    })
     app.use('/auth', authRouter);
     app.use('/pharmacies',pharmacyRouter);
     app.use('/drugs',drugRouter);
     app.use('/alternativeDrugs',alternativeDrugRouter);

}


