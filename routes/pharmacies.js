const {Router} = require('express');
const {pharmacyController} = require('../controllers')
const {auth} = require('../middlewares')


const router = Router();

router
       .get('/',pharmacyController.getPharmacies)
       .get('/pages-count',pharmacyController.getPharmaciesPagesCount)
       .get('/:id',pharmacyController.getOnePharmacy)
       .post('/add',auth, pharmacyController.addPharmacy)
       .delete('/remove/:id',auth,pharmacyController.removePharmacy)
       .put('/update/:id',auth,pharmacyController.updatePharmacy)

module.exports = router;