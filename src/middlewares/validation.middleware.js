const Joi = require("joi");

exports.validateLead = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    company: Joi.string().required(),
    status: Joi.string().valid("new", "contacted", "qualified", "closed"),
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ success: false, message: error.message });
  }

  next();
};
