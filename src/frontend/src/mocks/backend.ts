import type { backendInterface, BookingView, BookingStatus, ServiceType } from "../backend.d";

export const mockBackend: backendInterface = {
  getAllBookings: async (): Promise<BookingView[]> => [
    {
      id: BigInt(1),
      customerName: "Ramesh Kumar",
      status: "Pending" as unknown as BookingStatus,
      serviceType: "FridgeRepair" as unknown as ServiceType,
      submittedAt: BigInt(Date.now()),
      preferredDateTime: "2026-04-20T10:00",
      problemDescription: "Fridge is not cooling properly",
      phone: "9876543210",
    },
    {
      id: BigInt(2),
      customerName: "Sunita Devi",
      status: "Completed" as unknown as BookingStatus,
      serviceType: "WashingMachineRepair" as unknown as ServiceType,
      submittedAt: BigInt(Date.now() - 86400000),
      preferredDateTime: "2026-04-18T14:00",
      problemDescription: "Washing machine drum not spinning",
      phone: "9123456789",
    },
  ],
  submitBooking: async (req) => ({
    id: BigInt(3),
    customerName: req.customerName,
    status: "Pending" as unknown as BookingStatus,
    serviceType: req.serviceType,
    submittedAt: BigInt(Date.now()),
    preferredDateTime: req.preferredDateTime,
    problemDescription: req.problemDescription,
    phone: req.phone,
  }),
  updateBookingStatus: async (_id, _status) => true,
};
