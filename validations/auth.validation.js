const Joi = require("joi");
const msgConf = require("../config/custom.messages.json");

///Auth Schema
module.exports = (data) => {
  const authSchema = Joi.object({
    email: Joi.string()
      .email({ tlds: { allow: false } }) // Ensures the string is a valid email address
      .required()
      .messages({
        "string.email": msgConf.auth.validation.invalidEmail,
        "any.required": msgConf.auth.validation.emailIdRequired,
      }),
    password: Joi.string().required().messages({
      "any.required": msgConf.auth.validation.passwordRequired,
    }),
  });
  return authSchema.validate(data);
};
