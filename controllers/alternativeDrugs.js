const { dbConnection } = require('../configurations');
const { AlternativeDrug } = require('../models')
const { ObjectId } = require('mongodb');
const createError = require('http-errors');
const {alternativeDrugValidator} = require('../validations');

const addAlternativeDrug = (req, res,next) => {
  const alternativeDrugData = req.body;

   const validation = alternativeDrugValidator.validate(alternativeDrugData)
    if (validation.error) {
        return next(createError(400, validation.error.message))
    }
    //حولت من سترينج لاوبجيكت اي دي عشان اجيبه من الداتا بيز حسب الداتا تايب تاعه
      alternativeDrugData.alternativeTo = alternativeDrugData.alternativeTo.map(id => new ObjectId(id));
      alternativeDrugData.availableIn = alternativeDrugData.availableIn.map(id => new ObjectId(id));

    const alternativeDrug = new AlternativeDrug(alternativeDrugData)

    alternativeDrug.saveAlternativeDrug((result) => {
        if (!result.status) {
            return next(createError(500))
        }
        return returnJson(res, 200, true, "Alternative Drug added successfully", "")
    })
}

const removeAlternativeDrug = (req, res, next) => {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
        return returnJson(res, 400, false, "Invalid ID", null);
    }

    const _id = new ObjectId(id);

    AlternativeDrug.removeAlternativeDrug(_id, (result) => {
        if (!result.status) {
            return returnJson(res, 404, false, result.message, null);
        }
        return returnJson(res, 200, true, result.message, null);
    });
}

const getOneAlternativeDrug = (req, res, next) => {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
        return returnJson(res, 400, false, "Invalid ID", null);
    }

    const _id = new ObjectId(id);

    AlternativeDrug.getOneAlternativeDrug( _id,(result) => {
        if (!result.status) {
            return returnJson(res, 404, false, result.message, null);
        }
        return returnJson(res, 200, true, " display Alternative Drug successfully", result);
    });
};


const updateAlternativeDrug = (req, res, next) => {
  const id = req.params.id;
  const alternativeDrugData = req.body;

   if (!ObjectId.isValid(id)) {
        return returnJson(res, 400, false, "Invalid ID", null);
  }
  const _id = new ObjectId(id);

   const validation = alternativeDrugValidator.validate(alternativeDrugData);
      if (validation.error) {
         return returnJson(res, 400, false, validation.error.message, null);
      }
      //عشان اجيب معلومات الادوية بناءا على الid
      alternativeDrugData.alternativeTo = alternativeDrugData.alternativeTo.map(id => new ObjectId(id));
      alternativeDrugData.availableIn = alternativeDrugData.availableIn.map(id => new ObjectId(id));

  AlternativeDrug.updateAlternativeDrug(_id, alternativeDrugData, (result) => {
    if (!result.status) {
      return returnJson(res, 404, false, 'Alternative Drug not found', null);
    }
    return returnJson(res, 200, true, 'Alternative Drug updated successfully', result);
  });
};


const getAlternativeDrugs = (req, res, next) => {
   const pageNum = parseInt(req.query.page) || 1;
    

    if (isNaN(pageNum)) {
         return res.status(400).json({
            status: false,
            message: "Number of page is required"
        })
    }

    const limit = 10;
    const skip = (pageNum - 1) * 10;

    dbConnection('alternativeDrugs', async (collection) => {
       try {
        const drugs = await collection.find({}).skip(skip).limit(limit).toArray();
        return returnJson(res, 200, true, 'The Alternative Drugs display process was completed successfully', drugs);
    } catch (err) {
      return returnJson(res, 500, false, 'Database error occurred', null);
    }
       
    })
}

const getAlternativeDrugsPagesCount = (req, res) => {
  dbConnection('alternativeDrugs', async (collection) => {
    try {
      const count = await collection.countDocuments({});
      const limit = 10;

      returnJson(res, 200, true, null, {
        pages: Math.ceil(count / limit)
      });
    } catch (err) {
      return returnJson(res, 500, false, err.message, null);
    }
  });
};


module.exports ={
getAlternativeDrugsPagesCount,getAlternativeDrugs,getOneAlternativeDrug,updateAlternativeDrug,removeAlternativeDrug,
addAlternativeDrug
}