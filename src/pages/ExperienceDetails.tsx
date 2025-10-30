import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fetchExperienceById, Experience, TimeSlot, experiences } from "@/data/experiences";

const ExperienceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [experience, setExperience] = useState<Experience | null>(null);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [quantity, setQuantity] = useState(1);

  // Fetch experience on component mount
  useEffect(() => {
    const loadExperience = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        let data = await fetchExperienceById(id);
        
        // If not found from API, try fallback data
        if (!data) {
          data = experiences.find((exp) => exp.id === id) || null;
        }
        
        if (!data) {
          setError("Experience not found");
          return;
        }
        
        // If API returned data but no slots, use fallback slots from hardcoded data
        if ((!data.slots || data.slots.length === 0)) {
          const fallbackExp = experiences.find((exp) => exp.id === id);
          if (fallbackExp && fallbackExp.slots) {
            data.slots = fallbackExp.slots;
          }
        }
        
        setExperience(data);
        if (data.slots && data.slots.length > 0) {
          setSlots(data.slots);
          const availableSlot = data.slots.find((s) => s.status === "available");
          if (availableSlot) {
            setSelectedSlot(availableSlot);
          }
        }
      } catch (err) {
        setError("Failed to load experience details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadExperience();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error || !experience) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold">{error || "Experience not found"}</h1>
          <Button onClick={() => navigate("/")} className="mt-4">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const subtotal = experience.price * quantity;
  const taxes = Math.round(subtotal * 0.06);
  const total = subtotal + taxes;

  const handleConfirm = () => {
    if (!selectedSlot) {
      alert("Please select a time slot");
      return;
    }
    navigate("/checkout", {
      state: {
        experienceId: experience.id,
        experience: experience.name,
        experiencePrice: experience.price,
        date: selectedSlot.date,
        time: selectedSlot.time,
        slotId: selectedSlot.id,
        quantity,
        subtotal,
        taxes,
        total,
      },
    });
  };

  // Group slots by date
  const slotsByDate: { [key: string]: TimeSlot[] } = {};
  slots.forEach((slot) => {
    if (!slotsByDate[slot.date]) {
      slotsByDate[slot.date] = [];
    }
    slotsByDate[slot.date].push(slot);
  });

  const availableSlots = slots.filter((s) => s.status === "available");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="aspect-video rounded-2xl overflow-hidden bg-muted">
              <img
                src={experience.image_url}
                alt={experience.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/800x450?text=Experience";
                }}
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold mb-2">{experience.name}</h1>
              <p className="text-muted-foreground">{experience.description}</p>
              {experience.category && (
                <Badge className="mt-2">{experience.category}</Badge>
              )}
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">Available Slots</h2>
              {availableSlots.length > 0 ? (
                <div className="space-y-3">
                  {Object.entries(slotsByDate).map(([date, dateSlots]) => (
                    <div key={date}>
                      <h3 className="font-medium mb-2 text-sm text-muted-foreground">{date}</h3>
                      <div className="flex gap-2 flex-wrap">
                        {dateSlots
                          .filter((s) => s.status === "available")
                          .map((slot) => (
                            <Button
                              key={slot.id}
                              variant={selectedSlot?.id === slot.id ? "default" : "outline"}
                              onClick={() => setSelectedSlot(slot)}
                              className="relative"
                            >
                              {slot.time}
                              {slot.capacity - slot.booked_count > 0 && (
                                <Badge
                                  variant="secondary"
                                  className="ml-2 bg-orange-100 text-orange-700"
                                >
                                  {slot.capacity - slot.booked_count} left
                                </Badge>
                              )}
                            </Button>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No available slots at the moment</p>
              )}
              <p className="text-sm text-muted-foreground mt-2">
                All times are in IST (GMT +5:30)
              </p>
            </div>

            {experience.category && (
              <div>
                <h2 className="text-xl font-semibold mb-2">Details</h2>
                <div className="bg-muted p-4 rounded-lg space-y-2 text-sm">
                  {experience.duration_minutes && (
                    <p><strong>Duration:</strong> {experience.duration_minutes} minutes</p>
                  )}
                  {experience.max_participants && (
                    <p><strong>Group Size:</strong> Up to {experience.max_participants} people</p>
                  )}
                  {experience.location && (
                    <p><strong>Location:</strong> {experience.location}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card border rounded-xl p-6 sticky top-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Price</span>
                <span className="text-2xl font-bold">₹{experience.price}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Quantity</span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-8 w-8"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="font-semibold w-8 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-8 w-8"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2 py-4 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxes (6%)</span>
                  <span>₹{taxes}</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold pt-2 border-t">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handleConfirm}
                disabled={!selectedSlot || availableSlots.length === 0}
              >
                {availableSlots.length === 0 ? "No Slots Available" : "Proceed to Checkout"}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExperienceDetails;
