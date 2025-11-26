
const bcrypt = require('bcrypt');
const saltRounds = 10; 
const { c_success, c_error, c_results,db,msgConf } = require("../startup/commonModules");
const UserModel = db.user;
exports.getAllUser = async (req,res)=>{

    try{
        const allData = await UserModel.find();
       //const allData = await UserModel.find().populate('roleId', 'roleName description');
        res.status(200).json(allData);

    }catch(error){
        res.status(400).json({message: error.message});
    }

}


exports.addAdminUser = async (req, res) => {
    try {
        const { password, ...otherData } = req.body;

        // Encrypt the password
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Combine the hashed password with the other user data
        const newUser = { ...otherData, password: hashedPassword };

        // Save the user to the database
        const allData = await UserModel.create(newUser);

        res.status(200).json(allData);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};



