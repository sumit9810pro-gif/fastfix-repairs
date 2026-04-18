import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import BookingLib "../lib/booking";
import Types "../types/booking";

mixin (
  bookings : List.List<Types.Booking>,
) {
  public func submitBooking(req : Types.SubmitBookingRequest) : async Types.BookingView {
    Runtime.trap("not implemented");
  };

  public query func getAllBookings() : async [Types.BookingView] {
    Runtime.trap("not implemented");
  };

  public func updateBookingStatus(id : Types.BookingId, status : Types.BookingStatus) : async Bool {
    Runtime.trap("not implemented");
  };
};
