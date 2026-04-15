const response = require("../helpers/response");

const validator = (schema) => {

    return (req, res, next) => {
        try {

            const { error } = schema.validate(req.body);

            if (error) {
                return response(res, 400, error.details[0].message);
            }
            next();
        } catch (error) {
            console.error("Error While Validating body", error);
            return response(res, 500, "Internal Server Error");
        }
    };
};

module.exports = validator;