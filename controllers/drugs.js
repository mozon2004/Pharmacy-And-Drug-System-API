const { dbConnection } = require('../configurations');
const { Drug } = require('../models')
const { ObjectId } = require('mongodb');
const createError = require('http-errors');
const {drugValidator} = require('../validations');

const addDrug = (req, res,next) => {
  const drugData = req.body;

   const validation = drugValidator.validate(drugData)
    if (validation.error) {
        return next(createError(400, validation.error.message))
    }
    const drug = new Drug(drugData)

    drug.saveDrug((result) => {
        if (!result.status) {
            return next(createError(500))
        }
        return returnJson(res, 200, true, "Drug added successfully", "")
    })
}

const removeDrug = (req, res, next) => {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
        return returnJson(res, 400, false, "Invalid ID", null);
    }

    const _id = new ObjectId(id);

    Drug.remove(_id, (result) => {
        if (!result.status) {
            return returnJson(res, 404, false, result.message, null);
        }
        return returnJson(res, 200, true, result.message, null);
    });
}

const getOneDrug = (req, res, next) => {
    const id = req.params.id;

    if (!ObjectId.isValid(id)) {
        return returnJson(res, 400, false, "Invalid ID", null);
    }

    const _id = new ObjectId(id);

    Drug.getOneDrug( _id,(result) => {
        if (!result.status) {
            return returnJson(res, 404, false, result.message, null);
        }
        return returnJson(res, 200, true, " display drug successfully", result);
    });
};


const updateDrug = (req, res, next) => {
  const id = req.params.id;
  const drugData = req.body;

   if (!ObjectId.isValid(id)) {
        return returnJson(res, 400, false, "Invalid ID", null);
  }
  const _id = new ObjectId(id);

   const validation = drugValidator.validate(drugData);
      if (validation.error) {
         return returnJson(res, 400, false, validation.error.message, null);
      }

  Drug.updateDrug(_id, drugData, (result) => {
    if (!result.status) {
      return returnJson(res, 404, false, 'Drug not found', null);
    }
    return returnJson(res, 200, true, 'Drug updated successfully', result);
  });
};


const getDrugs = (req, res, next) => {
   const pageNum = parseInt(req.query.page) || 1;
    

    if (isNaN(pageNum)) {
         return res.status(400).json({
            status: false,
            message: "Number of page is required"
        })
    }

    const limit = 10;
    const skip = (pageNum - 1) * 10;

    dbConnection('drugs', async (collection) => {
       try {
        const drugs = await collection.find({}).skip(skip).limit(limit).toArray();
        return returnJson(res, 200, true, 'The drug display process was completed successfully', drugs);
    } catch (err) {
      return returnJson(res, 500, false, 'Database error occurred', null);
    }
       
    })
}

const getDrugsPagesCount = (req, res) => {
  dbConnection('drugs', async (collection) => {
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
    addDrug,removeDrug,updateDrug,getOneDrug,getDrugsPagesCount,getDrugs
}


