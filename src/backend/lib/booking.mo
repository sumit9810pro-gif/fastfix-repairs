import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Types "../types/booking";

module {
  public type Booking = Types.Booking;
  public type BookingView = Types.BookingView;
  public type BookingId = Types.BookingId;
  public type BookingStatus = Types.BookingStatus;
  public type SubmitBookingRequest = Types.SubmitBookingRequest;

  public func toView(b : Booking) : BookingView {
    Runtime.trap("not implemented");
  };

  public func submit(
    bookings : List.List<Booking>,
    nextId : Nat,
    req : SubmitBookingRequest,
    now : Int,
  ) : Booking {
    Runtime.trap("not implemented");
  };

  public func getAll(bookings : List.List<Booking>) : [BookingView] {
    Runtime.trap("not implemented");
  };

  public func updateStatus(
    bookings : List.List<Booking>,
    id : BookingId,
    status : BookingStatus,
  ) : Bool {
    Runtime.trap("not implemented");
  };
};
