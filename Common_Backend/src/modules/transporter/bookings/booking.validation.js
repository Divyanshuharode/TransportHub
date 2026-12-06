const Joi = require("joi");

const validateBookingRequest = (req, res, next) => {
    const schema = Joi.object({
        assignment_id: Joi.string().guid().required(),
        status: Joi.string().valid("ACCEPTED", "REJECTED").required()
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

module.exports = { validateBookingRequest };