import { Router, Request, Response } from 'express';
import { supabase } from '../config/supabase.js';
import { validatePromoSchema } from '../validation/promoValidation.js';

export const promosRouter = Router();

/**
 * POST /api/promos/validate
 * Validate a promo code and return discount information
 */
promosRouter.post('/validate', async (req: Request, res: Response) => {
  try {
    const { error: validationError, value } = validatePromoSchema.validate(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: validationError.details.map((d) => d.message),
      });
    }

    const { code } = value;

    // Query promo by code
    const { data: promo, error } = await supabase
      .from('promos')
      .select('*')
      .eq('code', code.toUpperCase())
      .single();

    if (error && error.code === 'PGRST116') {
      // PGRST116 means no rows returned
      return res.status(404).json({
        success: false,
        error: 'Promo code not found',
      });
    }

    if (error) throw error;

    if (!promo.is_active) {
      return res.status(400).json({
        success: false,
        error: 'Promo code is inactive',
      });
    }

    res.json({
      success: true,
      data: {
        code: promo.code,
        value: promo.value,
        description: promo.description,
      },
    });
  } catch (err: any) {
    console.error('Error validating promo:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to validate promo code',
    });
  }
});

/**
 * GET /api/promos
 * Fetch all active promo codes (admin only)
 */
promosRouter.get('/', async (req: Request, res: Response) => {
  try {
    const { data: promos, error } = await supabase
      .from('promos')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data: promos,
      count: promos?.length || 0,
    });
  } catch (err: any) {
    console.error('Error fetching promos:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to fetch promos',
    });
  }
});
