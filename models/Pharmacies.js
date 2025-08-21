const {dbConnection} = require('../configurations')
const {pharmacyValidator} = require('../validations')

class Pharmacies {
  
  constructor(pharmacyData){
    this.pharmacyData =pharmacyData;
  }

  save(cb) {
  dbConnection('pharmacies', async (collection) => {
    try {
      await collection.insertOne(this.pharmacyData);
      cb({ status: true, data: this.pharmacyData });
    } catch (error) {
      cb({ status: false, message: 'Database error occurred' });
    }
  });
}


 static remove(_id, cb) {
    dbConnection('pharmacies', async (collection) => {
        try {
            const result = await collection.deleteOne({ _id });
            if (!result) {
                cb({ status: false, message: 'Pharmacy not found' });
            } else {
                cb({ status: true, message: 'Pharmacy removed successfully' });
            }
        } catch (err) {
            cb({ status: false, message: err.message });
        }
    });
}

    static validate(pharmacyData) {
        const validation = pharmacyValidator.validate(pharmacyData)
        return validation
    }


    static updatePharmacy (_id, pharmacyData, cb) {

       dbConnection('pharmacies', async (collection) => {
        try {
            const updatePharmacyData =  await collection.updateOne(
                     { _id },
                     { $set : {
                          name: pharmacyData.name,
                          address: pharmacyData.address,
                          phone: pharmacyData.phone,
                          medicines: pharmacyData.medicines
                       }}
                       );
            cb({ status: true, data: pharmacyData });
    } catch (err) {
            cb({ status: false, message: err.message });
    }
  });
};

static getOnePharmacy(_id, cb) {
  dbConnection('pharmacies', async (collection) => {
    try {
      const pharmacy = await collection.findOne({ _id });

      if (!pharmacy) {
        return cb({ status: false, message: 'Pharmacy not found' });
      }

      dbConnection('alternativeDrugs', async (collection) => {
        const availableDrugs = await collection.find({ availableIn: _id }).toArray();

        return cb({ status: true,  data: {  pharmacy, availableDrugs } });
      });

    } catch (err) {
      return cb({ status: false, message: err.message });
    }
  });
}

}


module.exports = Pharmacies