const {Router} = require('express');
const {alternativeDrugController} = require('../controllers')
const {auth} = require('../middlewares')


const router = Router();

router
       .get('/',alternativeDrugController.getAlternativeDrugs)
       .get('/pages-count',alternativeDrugController.getAlternativeDrugsPagesCount)
       .get('/:id',alternativeDrugController.getOneAlternativeDrug)
       .post('/add',auth, alternativeDrugController.addAlternativeDrug)
       .delete('/remove/:id',auth,alternativeDrugController.removeAlternativeDrug)
       .put('/update/:id',auth,alternativeDrugController.updateAlternativeDrug)

module.exports = router;