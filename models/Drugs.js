const {dbConnection} = require('../configurations')
const {drugValidator} = require('../validations')

class Drugs{

    constructor(drugData){
    this.drugData = drugData;
  }

  saveDrug(cb) {
  dbConnection('drugs', async (collection) => {
    try {
      await collection.insertOne(this.drugData);
      cb({ status: true, data: this.drugData });
    } catch (error) {
      cb({ status: false, error: error.message });
    }
  });
}


   static remove(_id, cb) {
    dbConnection('drugs', async (collection) => {
        try {
            const result = await collection.deleteOne({ _id });
            if (!result) {
                cb({ status: false, message: 'Drug not found' });
            } else {
                cb({ status: true, message: 'Drug removed successfully' });
            }
        } catch (err) {
            cb({ status: false, message: err.message });
        }
    });
}

   static validate(drugData) {
        const validation = drugValidator.validate(drugData)
        return validation
    }

   static updateDrug (_id, drugData, cb) {

       dbConnection('drugs', async (collection) => {
        try {
          const updateDrugData = await collection.updateOne(
             { _id },
             { $set: { 
                name: drugData.name,
                scientificName:drugData.scientificName,
                strength:drugData.strength,
                isAvailable:drugData.isAvailable,
            }
        });
            cb({ status: true, data: drugData });

        
    } catch (err) {
            cb({ status: false, message: err.message });
    }
  });
};


static getOneDrug(_id, cb) {
  dbConnection('drugs', async (drugCollection) => {
    try {
      const drug = await drugCollection.findOne({ _id });

      if (!drug) {
        return cb({ status: false, message: 'Drug not found' });
      }

      dbConnection('alternativeDrugs', async (altCollection) => {
        let alternatives = await altCollection.find({ alternativeTo: { $in: [_id] } }).toArray();

        dbConnection('pharmacies', async (pharmacyCollection) => {
          for (let i = 0; i < alternatives.length; i++) {
            const alt = alternatives[i];

            if (alt.availableIn && alt.availableIn.length > 0) {
              const pharmacyObjects = await pharmacyCollection
                .find({ _id: { $in: alt.availableIn } })
                .toArray();

              alternatives[i].availableIn = pharmacyObjects;
            } else {
              alternatives[i].availableIn = [];
            }
          }

          return cb({ status: true, data: { drug, alternatives } });
        });
      });
    } catch (err) {
      cb({ status: false, message: err.message });
    }
  });
}



}


module.exports = Drugs