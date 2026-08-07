const validation = require("express-validator");

const validate = (req, res, next) => {
  const errors = validation.validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: errors.array(),
    });
  }

  next();
};

const loginValidator = [
  validation
    .body("username")
    .isString()
    .withMessage("username should be character"),
  validation
    .body("password")
    .isLength({ min: 6, max: 16 })
    .withMessage("password should be min 6 character and max 16"),
  validate,
];

module.exports = loginValidator;
