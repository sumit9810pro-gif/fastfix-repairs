import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BookingId = bigint;
export type Timestamp = bigint;
export interface SubmitBookingRequest {
    customerName: string;
    serviceType: ServiceType;
    preferredDateTime: string;
    problemDescription: string;
    phone: string;
}
export interface BookingView {
    id: BookingId;
    customerName: string;
    status: BookingStatus;
    serviceType: ServiceType;
    submittedAt: Timestamp;
    preferredDateTime: string;
    problemDescription: string;
    phone: string;
}
export enum BookingStatus {
    Completed = "Completed",
    Pending = "Pending"
}
export enum ServiceType {
    FridgeRepair = "FridgeRepair",
    WashingMachineRepair = "WashingMachineRepair"
}
export interface backendInterface {
    getAllBookings(): Promise<Array<BookingView>>;
    submitBooking(req: SubmitBookingRequest): Promise<BookingView>;
    updateBookingStatus(id: BookingId, status: BookingStatus): Promise<boolean>;
}
