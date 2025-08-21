const {dbConnection} = require('../configurations')
const {alternativeDrugValidator} = require('../validations')
const { ObjectId } = require('mongodb');


class AlternativeDrug{

    constructor(alternativeDrugData){
    this.alternativeDrugData = alternativeDrugData;
  }

  saveAlternativeDrug(cb) {
  dbConnection('alternativeDrugs', async (collection) => {
    try {
      await collection.insertOne(this.alternativeDrugData);
      cb({ status: true, data: this.alternativeDrugData });
    } catch (error) {
      cb({ status: false, error: error.message });
    }
  });
}


   static removeAlternativeDrug(_id, cb) {
    dbConnection('alternativeDrugs', async (collection) => {
        try {
            const result = await collection.deleteOne({ _id });
            if (!result) {
                cb({ status: false, message: 'Alternative Drug not found' });
            } else {
                cb({ status: true, message: 'Alternative Drug removed successfully' });
            }
        } catch (err) {
            cb({ status: false, message: err.message });
        }
    });
}

   static validate(alternativeDrugData) {
        const validation = alternativeDrugValidator.validate(alternativeDrugData)
        return validation
    }

   static updateAlternativeDrug (_id, alternativeDrugData, cb) {

       dbConnection('alternativeDrugs', async (collection) => {
        try {
          const updateAlternativeDrugData = await collection.updateOne(
             { _id },
             { $set: { 
                name: alternativeDrugData.name,
                scientificName:alternativeDrugData.scientificName,
                strength:alternativeDrugData.strength,
                isAvailable:alternativeDrugData.isAvailable,
                alternativeTo:alternativeDrugData.alternativeTo,
                availableIn:alternativeDrugData.availableIn
            }
        });
            cb({ status: true, data: alternativeDrugData });

        
    } catch (err) {
            cb({ status: false, message: err.message });
    }
  });
};

static getOneAlternativeDrug(_id, cb) {
  dbConnection('alternativeDrugs', async (collection) => {
    try {
      const alternativeDrug = await collection.findOne({ _id });

      if (!alternativeDrug) {
        return cb({ status: false, message: 'Alternative Drug not found' });
      }

      dbConnection('pharmacies', async (pharmacyCollection) => {
        if (alternativeDrug.availableIn && alternativeDrug.availableIn.length > 0) {
          const pharmacies = await pharmacyCollection
            .find({ _id: { $in: alternativeDrug.availableIn } })
            .toArray();

          alternativeDrug.availableIn = pharmacies;
        } else {
          alternativeDrug.availableIn = [];
        }

        dbConnection('drugs', async (drugCollection) => {
          if (alternativeDrug.alternativeTo && alternativeDrug.alternativeTo.length > 0) {

            const drugIds = alternativeDrug.alternativeTo.map(id => new ObjectId(id));

            const mainDrugs = await drugCollection.find({ _id: { $in: drugIds  } }).toArray();

            // نرجعهم داخل alternativeTo بدل من mainDrugs
            alternativeDrug.alternativeTo = mainDrugs;
          } else {
            alternativeDrug.alternativeTo = [];
          }

          return cb({    status: true, data: alternativeDrug });
        });
      });
    } catch (err) {
      return cb({ status: false, message: err.message });
    }
  });
}


}


module.exports = AlternativeDrug