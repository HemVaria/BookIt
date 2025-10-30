import { Router, Request, Response } from 'express';
import { supabase } from '../config/supabase.js';

export const experiencesRouter = Router();

/**
 * GET /api/experiences
 * Fetch all experiences with their available slots
 */
experiencesRouter.get('/', async (req: Request, res: Response) => {
  try {
    const { data: experiences, error } = await supabase
      .from('experiences')
      .select('*');

    if (error) throw error;

    res.json({
      success: true,
      data: experiences,
      count: experiences?.length || 0,
    });
  } catch (err: any) {
    console.error('Error fetching experiences:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to fetch experiences',
    });
  }
});

/**
 * GET /api/experiences/:id
 * Fetch details of a specific experience with available slots
 */
experiencesRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Fetch experience details
    const { data: experience, error: expError } = await supabase
      .from('experiences')
      .select('*')
      .eq('id', id)
      .single();

    if (expError) throw expError;
    if (!experience) {
      return res.status(404).json({
        success: false,
        error: 'Experience not found',
      });
    }

    // Fetch available slots for this experience
    const { data: slots, error: slotsError } = await supabase
      .from('slots')
      .select('*')
      .eq('experience_id', id)
      .order('date', { ascending: true })
      .order('time', { ascending: true });

    if (slotsError) throw slotsError;

    res.json({
      success: true,
      data: {
        ...experience,
        slots: slots || [],
      },
    });
  } catch (err: any) {
    console.error('Error fetching experience details:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to fetch experience details',
    });
  }
});

/**
 * GET /api/experiences/:id/slots
 * Fetch available slots for an experience with optional date filtering
 */
experiencesRouter.get('/:id/slots', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { date, status } = req.query;

    let query = supabase
      .from('slots')
      .select('*')
      .eq('experience_id', id);

    if (date) {
      query = query.eq('date', date);
    }

    if (status) {
      query = query.eq('status', status);
    }

    const { data: slots, error } = await query
      .order('date', { ascending: true })
      .order('time', { ascending: true });

    if (error) throw error;

    res.json({
      success: true,
      data: slots,
      count: slots?.length || 0,
    });
  } catch (err: any) {
    console.error('Error fetching slots:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to fetch slots',
    });
  }
});
