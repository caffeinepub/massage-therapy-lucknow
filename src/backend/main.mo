import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";

actor {
  // Booking type definition
  type Booking = {
    clientName : Text;
    serviceType : Text;
    dateTime : Time.Time;
    duration : Nat;
    message : Text;
  };

  let bookings = List.empty<Booking>();

  // Create a new booking
  public shared ({ caller }) func createBooking(clientName : Text, serviceType : Text, dateTime : Time.Time, duration : Nat, message : Text) : async Text {
    if (clientName == "" or serviceType == "" or duration == 0) {
      Runtime.trap("Please provide valid booking details.");
    };

    let newBooking : Booking = {
      clientName;
      serviceType;
      dateTime;
      duration;
      message;
    };

    bookings.add(newBooking);
    "Your booking has been successfully submitted. We will contact you shortly to confirm the appointment.";
  };

  // Get all bookings
  public query ({ caller }) func getAllBookings() : async [Booking] {
    bookings.toArray();
  };
};
