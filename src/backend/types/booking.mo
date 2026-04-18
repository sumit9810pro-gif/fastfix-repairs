import Common "common";

module {
  public type BookingId = Common.BookingId;
  public type Timestamp = Common.Timestamp;

  public type ServiceType = {
    #FridgeRepair;
    #WashingMachineRepair;
  };

  public type BookingStatus = {
    #Pending;
    #Completed;
  };

  public type Booking = {
    id : BookingId;
    customerName : Text;
    phone : Text;
    serviceType : ServiceType;
    problemDescription : Text;
    preferredDateTime : Text;
    var status : BookingStatus;
    submittedAt : Timestamp;
  };

  public type BookingView = {
    id : BookingId;
    customerName : Text;
    phone : Text;
    serviceType : ServiceType;
    problemDescription : Text;
    preferredDateTime : Text;
    status : BookingStatus;
    submittedAt : Timestamp;
  };

  public type SubmitBookingRequest = {
    customerName : Text;
    phone : Text;
    serviceType : ServiceType;
    problemDescription : Text;
    preferredDateTime : Text;
  };
};
