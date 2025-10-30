import Joi from 'joi';

/**
 * Booking validation schema
 * Validates required fields and types for booking creation
 */
export const validateBookingSchema = Joi.object({
  user_name: Joi.string()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.empty': 'User name is required',
      'string.min': 'User name must be at least 2 characters',
    }),

  user_contact: Joi.string()
    .email()
    .required()
    .messages({
      'string.empty': 'User contact (email) is required',
      'string.email': 'User contact must be a valid email',
    }),

  experience_id: Joi.string()
    .uuid()
    .required()
    .messages({
      'string.empty': 'Experience ID is required',
      'string.guid': 'Invalid experience ID format',
    }),

  slot_id: Joi.string()
    .uuid()
    .required()
    .messages({
      'string.empty': 'Slot ID is required',
      'string.guid': 'Invalid slot ID format',
    }),

  promo_code: Joi.string()
    .max(50)
    .optional()
    .allow('')
    .messages({
      'string.max': 'Promo code must be less than 50 characters',
    }),
});
