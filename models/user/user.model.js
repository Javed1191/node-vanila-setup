const mongoose = require('mongoose');
const autopopulate = require('mongoose-autopopulate');
const validator = require('validator');
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');
const crypto = require('crypto');



const UserSchema = new mongoose.Schema({

  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: false,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate : [validator.isEmail,"Please enter valid email"],
  },
  mobileNumber: {
    type: String,
    required: false,
    unique : true,
  },
  mVerified: {
    type: Boolean,
    default: false,
  },
  eVerified: {
    type: Boolean,
    default: false,
  },
  DOB: {
    type: Date,
    required: false,
  },
  gender: {
    type: String,
    required: false,
  },
  provider: {
    type: String,
    required: false,
  },
  token: {
    type: String,
    required: false,
  },
  password: {
    type: String,
    required: false,
  },
  profilePhoto: {
    type: String,
    required: false,
  },
  // roleId: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: 'Role',
  //   required: true,
  //   //autopopulate:true,
  //   autopopulate: { select: 'description -_id' },
  // },
  isActive: {
    type: Boolean,
    default: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
  collection :'Users'
});


// Encypting passwords before saving
UserSchema.pre('save', async function(next) {
    

  if(!this.isModified('password')) {
      next();
  }

  this.tempPassword = this.password;
  this.password = await bcrypt.hash(this.password, 10)
});

// Return JSON Web Token
UserSchema.methods.getJwtToken = function() {
  return jwt.sign({ id : this._id}, process.env.JWT_SECRET, {
      expiresIn : process.env.JWT_EXPIRES_TIME
  });
}

// Compare user password in database password
UserSchema.methods.comparePassword = async function(enterPassword) {
  return await bcrypt.compare(enterPassword, this.password);
}

// Generate Password Reset Token
UserSchema.methods.getResetPasswordToken = function() {
  // Generate token
  const resetToken = crypto.randomBytes(20).toString('hex');

  // Hash and set to resetPasswordToken
  this.resetPasswordToken = crypto
          .createHash('sha256')
          .update(resetToken)
          .digest('hex');

  // Set token expire time
  this.resetPasswordExpire = Date.now() + 30*60*1000;

  return resetToken;
}

UserSchema.plugin(autopopulate);
const User = mongoose.model('Users', UserSchema);

module.exports = User;
