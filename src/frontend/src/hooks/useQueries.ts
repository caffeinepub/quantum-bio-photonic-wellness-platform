import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  MeridianReading,
  Modality,
  Patient,
  SessionLog,
  ThermalImage,
  UserProfile,
} from "../backend";
import { DoshaType, Gender, Meridian } from "../backend";
import { useActor } from "./useActor";

export type {
  Patient,
  SessionLog,
  UserProfile,
  MeridianReading,
  ThermalImage,
  Modality,
};
export { DoshaType, Gender, Meridian };

export function useGetAllPatients() {
  const { actor, isFetching } = useActor();
  return useQuery<Patient[]>({
    queryKey: ["patients"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPatients();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPatient(id: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Patient>({
    queryKey: ["patient", id],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getPatient(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetSessionsByPatient(patientId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<SessionLog[]>({
    queryKey: ["sessions", patientId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSessionLogsByPatient(patientId);
    },
    enabled: !!actor && !isFetching && !!patientId,
  });
}

export function useGetAllSessions() {
  const { actor, isFetching } = useActor();
  return useQuery<SessionLog[]>({
    queryKey: ["sessions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSessionLogs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreatePatient() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: {
      id: string;
      name: string;
      age: bigint;
      gender: Gender;
      contact: string;
      constitution: DoshaType;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.createPatient(
        p.id,
        p.name,
        p.age,
        p.gender,
        p.contact,
        p.constitution,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["patients"] }),
  });
}

export function useCreateSession() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (s: {
      sessionId: string;
      patientId: string;
      date: bigint;
      modalities: Modality[];
      notes: string;
      protocol: string;
      meridianReadings: [Meridian, MeridianReading][];
      thermalImages: ThermalImage[];
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.createSessionLog(
        s.sessionId,
        s.patientId,
        s.date,
        s.modalities,
        s.notes,
        s.protocol,
        s.meridianReadings,
        s.thermalImages,
      );
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["sessions"] });
      qc.invalidateQueries({ queryKey: ["sessions", vars.patientId] });
    },
  });
}

export function useGetUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveUserProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("No actor");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}
