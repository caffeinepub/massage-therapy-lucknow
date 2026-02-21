import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Booking {
    serviceType: string;
    duration: bigint;
    clientName: string;
    message: string;
    dateTime: Time;
}
export type Time = bigint;
export interface backendInterface {
    createBooking(clientName: string, serviceType: string, dateTime: Time, duration: bigint, message: string): Promise<string>;
    getAllBookings(): Promise<Array<Booking>>;
}
