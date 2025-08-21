const { dbConnection } = require('../configurations');
const { Pharmacy } = require('../models')
const { ObjectId } = require('mongodb')
const createError = require('http-errors');
const {pharmacyValidator} = require('../validations');

const addPharmacy = (req, res,next) => {
  const pharmacyData = req.body;

   const validation = pharmacyValidator.validate(pharmacyData)
    if (validation.error) {
        return next(createError(400, validation.error.message))
    }
    const pharmacy = new Pharmacy(pharmacyData)

    pharmacy.save((result) => {
        if (!result.status) {
            return next(createError(500))
        }
        return returnJson(res, 200, true, "", pharmacy.pharmacyData)
    })
}

const getPharmacies = (req, res, next) => {
   const pageNum = parseInt(req.query.page) || 1;
    

    if (isNaN(pageNum)) {
         return res.status(400).json({
            status: false,
            message: "Number of page is required"
        })
    }

    const limit = 10;
    const skip = (pageNum - 1) * 10;

    dbConnection('pharmacies', async (collection) => {
       try {
        const pharmacies = await collection.find({}).skip(skip).limit(limit).toArray();
        return returnJson(res, 200, true, 'The pharmacy display process was completed successfully', pharmacies);
    } catch (err) {
      return returnJson(res, 500, false, 'Database error occurred', null);
    }
       
    })
}

const getPharmaciesPagesCount = (req, res) => {
    dbConnection('pharmacies', async (collection) => {
        const count = await collection.countDocuments({});
        const limit = 10;

        returnJson(res, 200, true, null, {
            pages: Math.ceil(count / limit)
        });
    });
};

const getOnePharmacy = (req, res, next) => {
  const id = req.params.id;

  if (!ObjectId.isValid(id)) {
    return returnJson(res, 400, false, 'Id is not valid', null);
  }

  const _id = new ObjectId(id);

   Pharmacy.getOnePharmacy(_id,(result)=>{
    if (!result.status) {
            return returnJson(res, 404, false, result.message, null);
      }
          return returnJson(res, 200, true, "display pharmacy successfully", result);

   })

};


const removePharmacy = (req, res, next) => {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
        return returnJson(res, 400, false, "Invalid ID", null);
    }

    const _id = new ObjectId(id);

    Pharmacy.remove(_id, (result) => {
        if (!result.status) {
            return returnJson(res, 404, false, result.message, null);
        }
        return returnJson(res, 200, true, result.message, null);
    });
};


const updatePharmacy = (req, res, next) => {
  const id = req.params.id;
  const pharmacyData = req.body;

   if (!ObjectId.isValid(id)) {
        return returnJson(res, 400, false, "Invalid ID", null);
  }
  const _id = new ObjectId(id);

   const validation = pharmacyValidator.validate(pharmacyData);
      if (validation.error) {
         return returnJson(res, 400, false, validation.error.message, null);
      }

  Pharmacy.updatePharmacy(_id, pharmacyData, (result) => {
    if (!result.status) {
      return returnJson(res, 404, false, 'Pharmacy not found', null);
    }
    return returnJson(res, 200, true, 'Pharmacy updated successfully', result);
  });
};


module.exports = {
  addPharmacy,getPharmacies,getPharmaciesPagesCount,getOnePharmacy,removePharmacy,updatePharmacy
};
