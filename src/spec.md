# Specification

## Summary
**Goal:** Add an online booking form that allows clients to schedule massage therapy appointments.

**Planned changes:**
- Create a BookingSection component with a booking form containing fields for client name, phone number, preferred date and time, massage type selection (Swedish, Deep Tissue, Sports, Relaxation), duration selection (60/90/120 minutes), and optional message
- Position the BookingSection between the BenefitsSection and ContactSection
- Implement backend Motoko data structure to store booking submissions with client details, appointment datetime, selected service, duration, and message
- Create form submission handler that sends data to backend and displays confirmation message
- Add form validation and error handling

**User-visible outcome:** Clients can fill out and submit an online booking form to request massage appointments. After submission, they receive a confirmation message with their booking details and are informed that the therapist will call to confirm the appointment.
