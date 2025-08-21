const { dbConnection } = require("../configurations");
const { compareSync } = require('bcryptjs');

class User {
   
  static login(loginData) {
    return new Promise((resolve, reject) => {
      dbConnection('users', async (collection) => {
        try {
          const user = await collection.findOne({
            email: loginData.email
          });

          if (user) {
             const isPasswordCorrect = compareSync(loginData.password, user.password);
            if (isPasswordCorrect) {
              return resolve({
                status: true,
                data: user
              });
            }
          }
           
          // لو ما دخلنا if أو كلمة السر غلط
          return resolve({
            status: false,
            message: 'Invalid email or password'
          });

        } catch (err) {
          reject(err);
        }
      });
    });
  }

}

module.exports = User;

