import type {
  BookingStatus,
  BookingView,
  ServiceType,
  SubmitBookingRequest,
} from "./backend";

export type { BookingView, BookingStatus, ServiceType, SubmitBookingRequest };

export interface BookingFormValues {
  customerName: string;
  phone: string;
  serviceType: ServiceType;
  brandModel: string;
  problemDescription: string;
  preferredDateTime: string;
}
