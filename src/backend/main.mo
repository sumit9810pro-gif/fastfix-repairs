import List "mo:core/List";
import Types "types/booking";
import BookingMixin "mixins/booking-api";

actor {
  let bookings = List.empty<Types.Booking>();

  include BookingMixin(bookings);
};
