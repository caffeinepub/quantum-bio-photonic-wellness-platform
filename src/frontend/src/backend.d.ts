import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Time = bigint;
export interface Patient {
    id: string;
    age: bigint;
    contact: string;
    name: string;
    createdAt: Time;
    gender: Gender;
    constitution: DoshaType;
}
export interface TemperatureReading {
    temperature: number;
    zone: string;
}
export type Modality = {
    __kind__: "pma";
    pma: null;
} | {
    __kind__: "massage";
    massage: null;
} | {
    __kind__: "meditation";
    meditation: null;
} | {
    __kind__: "thermalScan";
    thermalScan: null;
} | {
    __kind__: "other";
    other: string;
} | {
    __kind__: "laser";
    laser: null;
} | {
    __kind__: "nutritionalCounseling";
    nutritionalCounseling: null;
} | {
    __kind__: "acupuncture";
    acupuncture: null;
};
export interface ThermalImage {
    temperatureReadings: Array<TemperatureReading>;
    imageRef: ExternalBlob;
    bodyZone: string;
}
export interface SessionLog {
    id: string;
    protocol: string;
    thermalImages: Array<ThermalImage>;
    patientId: string;
    date: Time;
    meridianReadings: Array<[Meridian, MeridianReading]>;
    modalities: Array<Modality>;
    notes: string;
}
export interface MeridianReading {
    qiValue: number;
    vata: number;
    acidBase: number;
    pitta: number;
    kapha: number;
}
export interface UserProfile {
    name: string;
    practitionerRole: PracticionerRole;
}
export enum DoshaType {
    vata = "vata",
    pitta = "pitta",
    kapha = "kapha"
}
export enum Gender {
    other = "other",
    female = "female",
    male = "male"
}
export enum Meridian {
    bl = "bl",
    gb = "gb",
    ht = "ht",
    ki = "ki",
    li = "li",
    lr = "lr",
    lu = "lu",
    pc = "pc",
    si = "si",
    sp = "sp",
    st = "st",
    te = "te"
}
export enum PracticionerRole {
    admin = "admin",
    nurse = "nurse",
    assistant = "assistant",
    practicioner = "practicioner"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createPatient(id: string, name: string, age: bigint, gender: Gender, contact: string, constitution: DoshaType): Promise<void>;
    createSessionLog(sessionId: string, patientId: string, date: Time, modalities: Array<Modality>, notes: string, protocol: string, meridianReadings: Array<[Meridian, MeridianReading]>, thermalImages: Array<ThermalImage>): Promise<void>;
    getAllPatients(): Promise<Array<Patient>>;
    getAllSessionLogs(): Promise<Array<SessionLog>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPatient(id: string): Promise<Patient>;
    getSessionLog(id: string): Promise<SessionLog>;
    getSessionLogsByPatient(patientId: string): Promise<Array<SessionLog>>;
    getSessionsByModality(modality: Modality): Promise<Array<SessionLog>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
