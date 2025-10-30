import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, Mail, Calendar, Clock, IndianRupee } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ConfirmationState {
  bookingId?: string;
  refId: string;
  experience: string;
  userName?: string;
  userEmail?: string;
  date?: string;
  time?: string;
  total?: number;
}

const Confirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ConfirmationState;

  if (!state) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto space-y-8">
          {/* Success Message */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="rounded-full bg-green-50 border-2 border-green-200 p-6">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl font-bold">Booking Confirmed!</h1>
              <p className="text-lg text-muted-foreground">
                Your experience booking has been successfully confirmed.
              </p>
            </div>
          </div>

          {/* Booking Details Card */}
          <Card className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4 pb-6 border-b">
              <div>
                <p className="text-sm text-muted-foreground">Booking Reference</p>
                <p className="text-2xl font-bold text-green-600">{state.refId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Booking ID</p>
                <p className="text-sm font-mono break-all">{state.bookingId || "—"}</p>
              </div>
            </div>

            {/* Experience Details */}
            <div className="space-y-4">
              <h2 className="font-semibold text-lg">Booking Details</h2>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="text-muted-foreground">
                    <span className="inline-block w-5">🎫</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-medium">{state.experience}</p>
                  </div>
                </div>

                {state.date && (
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">{state.date}</p>
                    </div>
                  </div>
                )}

                {state.time && (
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="font-medium">{state.time} IST</p>
                    </div>
                  </div>
                )}

                {state.total !== undefined && (
                  <div className="flex items-center gap-3">
                    <IndianRupee className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Total Amount Paid</p>
                      <p className="font-medium text-lg">₹{state.total}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Passenger Details */}
            {(state.userName || state.userEmail) && (
              <>
                <div className="border-t pt-6 space-y-4">
                  <h2 className="font-semibold text-lg">Passenger Details</h2>
                  
                  <div className="space-y-3">
                    {state.userName && (
                      <div className="flex items-center gap-3">
                        <div className="text-muted-foreground">👤</div>
                        <div>
                          <p className="text-sm text-muted-foreground">Name</p>
                          <p className="font-medium">{state.userName}</p>
                        </div>
                      </div>
                    )}

                    {state.userEmail && (
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p className="font-medium break-all">{state.userEmail}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900">
                    ✓ A confirmation email has been sent to <strong>{state.userEmail}</strong>
                  </p>
                </div>
              </>
            )}
          </Card>

          {/* Next Steps */}
          <Card className="bg-muted p-6">
            <h2 className="font-semibold text-lg mb-4">What's Next?</h2>
            <ul className="space-y-2 text-sm">
              <li className="flex gap-2">
                <span className="text-green-600">✓</span>
                <span>Check your email for booking confirmation and details</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600">✓</span>
                <span>Arrive 15 minutes early at the designated location</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600">✓</span>
                <span>Bring a valid ID and keep your booking reference handy</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600">✓</span>
                <span>Follow all safety guidelines provided by the operator</span>
              </li>
            </ul>
          </Card>

          {/* Actions */}
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => navigate("/")}
              size="lg"
              className="px-8"
            >
              Back to Home
            </Button>
            <Button
              variant="outline"
              onClick={() => window.print()}
              size="lg"
            >
              Print Confirmation
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Confirmation;
