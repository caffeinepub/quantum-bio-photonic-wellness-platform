import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  include MixinStorage();

  type Gender = { #male; #female; #other };
  type DoshaType = { #vata; #pitta; #kapha };
  type Meridian = { #gb; #lr; #st; #sp; #bl; #ki; #si; #ht; #li; #lu; #te; #pc };

  type Modality = {
    #laser; #thermalScan; #pma; #acupuncture; #massage;
    #meditation; #nutritionalCounseling; #other : Text;
  };

  type TemperatureReading = { zone : Text; temperature : Float; };

  type ThermalImage = {
    imageRef : Storage.ExternalBlob;
    bodyZone : Text;
    temperatureReadings : [TemperatureReading];
  };

  type MeridianReading = {
    qiValue : Float; pitta : Float; kapha : Float; vata : Float; acidBase : Float;
  };

  type Patient = {
    id : Text; name : Text; age : Nat; gender : Gender;
    contact : Text; constitution : DoshaType; createdAt : Time.Time;
  };

  type SessionLog = {
    id : Text; patientId : Text; date : Time.Time;
    modalities : [Modality]; notes : Text; protocol : Text;
    meridianReadings : [(Meridian, MeridianReading)];
    thermalImages : [ThermalImage];
  };

  type PracticionerRole = { #practicioner; #admin; #nurse; #assistant; };

  public type UserProfile = { name : Text; practitionerRole : PracticionerRole; };

  let patients = Map.empty<Text, Patient>();
  let sessions = Map.empty<Text, SessionLog>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles.add(caller, profile);
  };

  public shared func createPatient(id : Text, name : Text, age : Nat, gender : Gender, contact : Text, constitution : DoshaType) : async () {
    patients.add(id, { id; name; age; gender; contact; constitution; createdAt = Time.now() });
  };

  public query func getPatient(id : Text) : async Patient {
    switch (patients.get(id)) {
      case (null) { Runtime.trap("Patient not found") };
      case (?p) { p };
    };
  };

  public query func getAllPatients() : async [Patient] {
    patients.values().toArray();
  };

  public shared func createSessionLog(sessionId : Text, patientId : Text, date : Time.Time, modalities : [Modality], notes : Text, protocol : Text, meridianReadings : [(Meridian, MeridianReading)], thermalImages : [ThermalImage]) : async () {
    sessions.add(sessionId, { id = sessionId; patientId; date; modalities; notes; protocol; meridianReadings; thermalImages });
  };

  public query func getSessionLog(id : Text) : async SessionLog {
    switch (sessions.get(id)) {
      case (null) { Runtime.trap("Session not found") };
      case (?s) { s };
    };
  };

  public query func getAllSessionLogs() : async [SessionLog] {
    sessions.values().toArray();
  };

  public query func getSessionLogsByPatient(patientId : Text) : async [SessionLog] {
    sessions.values().toArray().filter(func(s) { s.patientId == patientId });
  };

  public query func getSessionsByModality(modality : Modality) : async [SessionLog] {
    sessions.values().toArray().filter(func(s) {
      s.modalities.find(func(m) { m == modality }) != null
    });
  };
};
