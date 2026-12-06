
const Joi = require("joi");

const validateRegister = (req, res, next) => {
    const schema = Joi.object({
        customer_name: Joi.string().min(3).max(100).required(),
        email: Joi.string().email().max(150).required(),
        mobile_number: Joi.string().pattern(/^[0-9]{10,15}$/).required(),
        password: Joi.string().min(6).max(100).required()
    });

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    next();
};

const validateLogin = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().max(150).required(),
        password: Joi.string().required()
    });

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({ success: false, message: error.details[0].message });
    }

    next();
};

module.exports = { validateRegister, validateLogin };

