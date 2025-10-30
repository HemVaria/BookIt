import Joi from 'joi';

/**
 * Promo code validation schema
 */
export const validatePromoSchema = Joi.object({
  code: Joi.string()
    .uppercase()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'Promo code is required',
      'string.min': 'Promo code must be at least 2 characters',
    }),
});
