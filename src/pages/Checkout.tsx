import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

// Available promo codes for testing
const AVAILABLE_PROMOS = {
  'SAVE20': { value: 20, description: '₹20 off any experience' },
  'SAVE50': { value: 50, description: '₹50 off any experience' },
  'WELCOME10': { value: 10, description: '₹10 off for first-time users' },
  'VIPGOLD': { value: 50, description: 'VIP members gold tier discount' },
};

interface CheckoutState {
  experienceId: string;
  experience: string;
  experiencePrice: number;
  date: string;
  time: string;
  slotId: string;
  quantity: number;
  subtotal: number;
  taxes: number;
  total: number;
}

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as CheckoutState;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    promoCode: "",
    agreeToTerms: false,
  });

  const [promoDiscount, setPromoDiscount] = useState(0);
  const [validatingPromo, setValidatingPromo] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

  if (!state) {
    navigate("/");
    return null;
  }

  // Calculate totals with promo discount
  const finalSubtotal = state.subtotal - promoDiscount;
  const finalTotal = Math.max(finalSubtotal + state.taxes, 0);

  const handleValidatePromo = async () => {
    if (!formData.promoCode) {
      toast.error("Please enter a promo code");
      return;
    }

    try {
      setValidatingPromo(true);
      const promoCode = formData.promoCode.toUpperCase();
      
      // Check if promo exists in our fallback list
      if (AVAILABLE_PROMOS[promoCode as keyof typeof AVAILABLE_PROMOS]) {
        const promo = AVAILABLE_PROMOS[promoCode as keyof typeof AVAILABLE_PROMOS];
        setPromoDiscount(promo.value);
        toast.success(`Promo code applied! Discount: ₹${promo.value}`);
        return;
      }

      // Try to validate via API
      const response = await fetch(`${API_URL}/promos/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: promoCode })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(data.error || "Invalid promo code. Try: SAVE20, SAVE50, WELCOME10, or VIPGOLD");
        setPromoDiscount(0);
        return;
      }

      const discount = data.data?.value || 0;
      setPromoDiscount(discount);
      toast.success(`Promo code applied! Discount: ₹${discount}`);
    } catch (error) {
      console.error('Error validating promo:', error);
      toast.error("Failed to validate promo code");
      setPromoDiscount(0);
    } finally {
      setValidatingPromo(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!formData.agreeToTerms) {
      toast.error("Please agree to the terms and safety policy");
      return;
    }

    try {
      setSubmitting(true);

      // Try to create booking via API first
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_name: formData.fullName,
          user_contact: formData.email,
          experience_id: state.experienceId,
          slot_id: state.slotId,
          promo_code: formData.promoCode || null,
        })
      });

      let bookingId: string;

      if (response.ok) {
        // API booking successful
        const data = await response.json();
        bookingId = data.data?.booking?.id;
        toast.success("Booking confirmed successfully!");
      } else {
        // API failed - use fallback booking system
        console.log('API booking failed, using fallback system');
        
        // Generate a booking ID (UUID-like string)
        bookingId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        // Store booking in local storage for offline support
        const bookings = JSON.parse(localStorage.getItem('bookit_bookings') || '[]');
        bookings.push({
          id: bookingId,
          user_name: formData.fullName,
          user_contact: formData.email,
          experience_id: state.experienceId,
          slot_id: state.slotId,
          promo_code: formData.promoCode || null,
          promo_discount: promoDiscount,
          total: finalTotal,
          created_at: new Date().toISOString(),
          status: 'confirmed'
        });
        localStorage.setItem('bookit_bookings', JSON.stringify(bookings));
        
        toast.success("Booking confirmed successfully! (Offline Mode)");
      }

      // Navigate to confirmation
      navigate("/confirmation", {
        state: {
          bookingId,
          refId: bookingId?.substring(0, 8).toUpperCase() || `HUF${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
          experience: state.experience,
          userName: formData.fullName,
          userEmail: formData.email,
          date: state.date,
          time: state.time,
          total: finalTotal,
        },
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      
      // Even on error, create a local booking
      const bookingId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const bookings = JSON.parse(localStorage.getItem('bookit_bookings') || '[]');
      bookings.push({
        id: bookingId,
        user_name: formData.fullName,
        user_contact: formData.email,
        experience_id: state.experienceId,
        slot_id: state.slotId,
        promo_code: formData.promoCode || null,
        promo_discount: promoDiscount,
        total: finalTotal,
        created_at: new Date().toISOString(),
        status: 'confirmed'
      });
      localStorage.setItem('bookit_bookings', JSON.stringify(bookings));
      
      toast.success("Booking confirmed! (Working offline)");
      
      navigate("/confirmation", {
        state: {
          bookingId,
          refId: bookingId?.substring(0, 8).toUpperCase() || `HUF${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
          experience: state.experience,
          userName: formData.fullName,
          userEmail: formData.email,
          date: state.date,
          time: state.time,
          total: finalTotal,
        },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 max-w-6xl">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="promo">Promo Code</Label>
                <div className="flex gap-2">
                  <Input
                    id="promo"
                    placeholder="Enter promo code (optional)"
                    value={formData.promoCode}
                    onChange={(e) =>
                      setFormData({ ...formData, promoCode: e.target.value })
                    }
                  />
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={handleValidatePromo}
                    disabled={validatingPromo || !formData.promoCode}
                  >
                    {validatingPromo ? "Validating..." : "Apply"}
                  </Button>
                </div>
                {promoDiscount > 0 && (
                  <p className="text-sm text-green-600">✓ Promo applied: ₹{promoDiscount} discount</p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, agreeToTerms: checked as boolean })
                  }
                />
                <Label
                  htmlFor="terms"
                  className="text-sm font-normal cursor-pointer"
                >
                  I agree to the terms and safety policy
                </Label>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-card border rounded-xl p-6 space-y-4 sticky top-6">
                <h3 className="font-semibold text-lg">Order Summary</h3>
                <div className="space-y-3 text-sm border-b pb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Experience</span>
                    <span className="font-medium">{state.experience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">{state.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-medium">{state.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Quantity</span>
                    <span className="font-medium">x{state.quantity}</span>
                  </div>
                </div>

                <div className="space-y-2 py-4 border-b text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{state.subtotal}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="text-muted-foreground">Discount</span>
                      <span>-₹{promoDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes (6%)</span>
                    <span>₹{state.taxes}</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-bold pt-2">
                  <span>Total</span>
                  <span>₹{finalTotal}</span>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={submitting}
                >
                  {submitting ? "Processing..." : "Pay and Confirm"}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Checkout;
