const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const CatchAsyncErrors = require("../middlewares/catch.async.errors.middleware");

const {
  c_success,
  c_error,
  c_results,
  db,
  msgConf,
  logger,
} = require("../startup/commonModules");
const UserModel = db.user;
const { validateUser } = require("../validations/admin.validation");

exports.addAdmin = async (req, res) => {
  try {
    const user = await UserModel.create(req.body);
    res.status(200).json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
exports.getAllUser = async (req, res) => {
  try {
    const allData = await UserModel.find();
    res.status(200).json(allData);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


exports.login = async (req, res, next) => {
  try {
    console.log("Req.Body",req.body);
    const { error, value } = validateUser(req.body);
    if (error) {
      return res
        .status(400)
        .json(c_error(error.details[0].message, res.statusCode));
    }
    // const { email, password, role } = value;
    const { email, password } = value;

    // Finding user in database
    const user = await UserModel.findOne({ email, isDeleted: false }).select(
      "+password"
    );


    if (!user) {
      return res
        .status(401)
        .json(c_error(msgConf.auth.validation.userNotFound, res.statusCode));
    }

    if (!user.isActive) {
      return res
        .status(400)
        .json(c_error(msgConf.auth.validation.userInactive, res.statusCode));
    }

    // Check if password is correct
    const isPasswordMatched = await user.comparePassword(password);

    if (!isPasswordMatched) {
      return res
        .status(401)
        .json(c_error(msgConf.auth.validation.loginFailed, res.statusCode));
    }

    // Create a JWT token
    // const token = jwt.sign(
    //   { userId: user._id, roleId: user.roleId },
    //   process.env.JWT_TOKEN_KEY,

    //   { expiresIn: process.env.JWT_EXPIRES_TIME }
    // );

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_TOKEN_KEY,
      { expiresIn: process.env.JWT_EXPIRES_TIME }
    );


    return res
      .status(200)
      .json(
        c_success(
          msgConf.success,
          c_results(msgConf.auth.loginSuccess, { user, token }),
          res.statusCode
        )
      );
  } catch (err) {
    logger.error(`login ${err.message}`);
    res
      .status(500)
      .json(c_error(err.message || msgConf.auth.loginFailed, res.statusCode));
  }
};


exports.createUser = async (req, res) => {
  const existingUser = await UserModel.findOne({
    $or: [
      { email: req?.body?.email },
      { mobileNumber: req?.body?.mobileNumber },
    ],
  });
  if (existingUser) {
    return res
      .status(400)
      .json(c_error(`Email or Mobile already exists`, res.statusCode));
  }
  const user = await UserModel.create(req.body);

  if (user) {
    return res
      .status(200)
      .json(
        c_success(
          msgConf.success,
          c_results("User created successfully", user),
          res.statusCode
        )
      );
  }
};

exports.createUserOld = CatchAsyncErrors(async (req, res, next) => {
  let firstName = "Admin1";
  let lastName = "Admin1";
  const user1 = await UserModel.create({
    firstName,
    lastName,
    email: "admin1@4fox.com",
    mobileNumber: "3455454546",
    password: "Magnitude#2025",
    role: "admin",
    roleId: "66a4c10fe1aa712405da1e70",
  });
});
