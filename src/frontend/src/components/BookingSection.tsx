import { CalendarCheck } from 'lucide-react';
import BookingForm from './BookingForm';

export default function BookingSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <CalendarCheck className="h-8 w-8 text-primary" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Book Your Appointment
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Submit your appointment request below and we will call you to confirm your booking and answer any questions.
            </p>
          </div>

          <BookingForm />

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              * Required fields • All bookings are subject to availability and confirmation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
