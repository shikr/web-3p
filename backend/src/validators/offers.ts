import { body } from "express-validator";

export const createOfferValidator = [
  body('name').isString().trim().notEmpty({ ignore_whitespace: true }).withMessage('name is required'),
  body('discountPercentage').isInt({ min: 1, max: 100 }).withMessage('discountPercentage is required')
]
