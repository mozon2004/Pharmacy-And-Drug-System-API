const {Router} = require('express');
const {drugController} = require('../controllers')
const {auth} = require('../middlewares')


const router = Router();

router
       .get('/',drugController.getDrugs)
       .get('/pages-count',drugController.getDrugsPagesCount)
       .get('/:id',drugController.getOneDrug)
       .post('/add',auth, drugController.addDrug)
       .delete('/remove/:id',auth,drugController.removeDrug)
       .put('/update/:id',auth,drugController.updateDrug)

module.exports = router;
