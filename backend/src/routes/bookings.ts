import { Router, Request, Response } from 'express';
import { supabase } from '../config/supabase.js';
import { validateBookingSchema } from '../validation/bookingValidation.js';

export const bookingsRouter = Router();

/**
 * POST /api/bookings
 * Create a new booking with validation and double-booking prevention
 */
bookingsRouter.post('/', async (req: Request, res: Response) => {
  try {
    // Validate request body
    const { error: validationError, value } = validateBookingSchema.validate(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: validationError.details.map((d) => d.message),
      });
    }

    const { user_name, user_contact, experience_id, slot_id, promo_code } = value;

    // Check if slot exists and is available
    const { data: slot, error: slotError } = await supabase
      .from('slots')
      .select('*')
      .eq('id', slot_id)
      .eq('experience_id', experience_id)
      .single();

    if (slotError || !slot) {
      return res.status(404).json({
        success: false,
        error: 'Slot not found',
      });
    }

    if (slot.status !== 'available') {
      return res.status(409).json({
        success: false,
        error: 'Slot is not available',
        details: `Current status: ${slot.status}`,
      });
    }

    // Check for existing bookings for this slot (prevent double booking)
    const { data: existingBookings, error: bookingCheckError } = await supabase
      .from('bookings')
      .select('id')
      .eq('slot_id', slot_id)
      .eq('status', 'confirmed');

    if (bookingCheckError) throw bookingCheckError;

    if (existingBookings && existingBookings.length > 0) {
      return res.status(409).json({
        success: false,
        error: 'This slot has already been booked',
      });
    }

    // Validate promo code if provided
    let promoDiscount = 0;
    if (promo_code) {
      const { data: promo, error: promoError } = await supabase
        .from('promos')
        .select('*')
        .eq('code', promo_code.toUpperCase())
        .eq('is_active', true)
        .single();

      if (promoError && promoError.code !== 'PGRST116') {
        // PGRST116 is "no rows returned" which is okay
        throw promoError;
      }

      if (!promo) {
        return res.status(400).json({
          success: false,
          error: 'Invalid or inactive promo code',
        });
      }

      promoDiscount = promo.value;
    }

    // Create booking
    const { data: newBooking, error: bookingError } = await supabase
      .from('bookings')
      .insert([
        {
          user_name,
          user_contact,
          experience_id,
          slot_id,
          promo_code: promo_code?.toUpperCase() || null,
          promo_discount: promoDiscount,
          status: 'confirmed',
          created_at: new Date().toISOString(),
        },
      ])
      .select();

    if (bookingError) throw bookingError;

    // Update slot status to booked
    const { error: updateSlotError } = await supabase
      .from('slots')
      .update({ status: 'booked' })
      .eq('id', slot_id);

    if (updateSlotError) throw updateSlotError;

    // Fetch experience details for response
    const { data: experience } = await supabase
      .from('experiences')
      .select('*')
      .eq('id', experience_id)
      .single();

    res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully',
      data: {
        booking: newBooking?.[0],
        experience,
        promo_discount: promoDiscount,
      },
    });
  } catch (err: any) {
    console.error('Error creating booking:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to create booking',
    });
  }
});

/**
 * GET /api/bookings/:id
 * Fetch booking details
 */
bookingsRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const { data: booking, error } = await supabase
      .from('bookings')
      .select(`
        *,
        experiences(name, description, price, image_url),
        slots(date, time)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found',
      });
    }

    res.json({
      success: true,
      data: booking,
    });
  } catch (err: any) {
    console.error('Error fetching booking:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to fetch booking',
    });
  }
});

/**
 * GET /api/bookings
 * Fetch all bookings (with optional filtering)
 */
bookingsRouter.get('/', async (req: Request, res: Response) => {
  try {
    const { user_contact, status, experience_id } = req.query;

    let query = supabase.from('bookings').select('*');

    if (user_contact) {
      query = query.eq('user_contact', user_contact);
    }

    if (status) {
      query = query.eq('status', status);
    }

    if (experience_id) {
      query = query.eq('experience_id', experience_id);
    }

    const { data: bookings, error } = await query.order('created_at', { ascending: false });

    if (error) throw error;

    res.json({
      success: true,
      data: bookings,
      count: bookings?.length || 0,
    });
  } catch (err: any) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to fetch bookings',
    });
  }
});

/**
 * PUT /api/bookings/:id/cancel
 * Cancel a booking
 */
bookingsRouter.put('/:id/cancel', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Fetch booking to get slot_id
    const { data: booking, error: fetchError } = await supabase
      .from('bookings')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError || !booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found',
      });
    }

    // Update booking status
    const { error: updateBookingError } = await supabase
      .from('bookings')
      .update({ status: 'cancelled' })
      .eq('id', id);

    if (updateBookingError) throw updateBookingError;

    // Update slot status back to available
    const { error: updateSlotError } = await supabase
      .from('slots')
      .update({ status: 'available' })
      .eq('id', booking.slot_id);

    if (updateSlotError) throw updateSlotError;

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
    });
  } catch (err: any) {
    console.error('Error cancelling booking:', err);
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to cancel booking',
    });
  }
});
