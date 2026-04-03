import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Activity, CalendarDays, PlusCircle, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllPatients, useGetAllSessions } from "../hooks/useQueries";

const DOSHA_COLORS: Record<string, string> = {
  vata: "text-chart-4",
  pitta: "text-chart-2",
  kapha: "text-chart-3",
};

const MODALITY_LABELS: Record<string, string> = {
  pma: "PMA",
  laser: "Laser",
  thermalScan: "Thermal",
  acupuncture: "Acupuncture",
  massage: "Massage",
  meditation: "Meditation",
  nutritionalCounseling: "Nutrition",
  other: "Other",
};

export default function Dashboard() {
  const { data: patients, isLoading: pLoading } = useGetAllPatients();
  const { data: sessions, isLoading: sLoading } = useGetAllSessions();

  const recentSessions = [...(sessions ?? [])]
    .sort((a, b) => Number(b.date - a.date))
    .slice(0, 5);

  const recentPatients = [...(patients ?? [])]
    .sort((a, b) => Number(b.createdAt - a.createdAt))
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-display text-2xl text-foreground">
            Clinical Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Quantum Bio-Photonic Wellness Platform
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            asChild
            size="sm"
            variant="outline"
            data-ocid="dashboard.patients.button"
          >
            <Link to="/patients">
              <Users className="h-4 w-4 mr-2" />
              Patients
            </Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground"
            data-ocid="dashboard.new_session.button"
          >
            <Link to="/sessions/new" search={{ patientId: "" }}>
              <PlusCircle className="h-4 w-4 mr-2" />
              New Session
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Stat cards */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4"
      >
        <Card className="border-border bg-card gold-glow">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Patients
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pLoading ? (
              <Skeleton
                className="h-8 w-16"
                data-ocid="dashboard.patients.loading_state"
              />
            ) : (
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-primary font-display">
                  {patients?.length ?? 0}
                </span>
                <Users className="h-5 w-5 text-muted-foreground mb-1" />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Total Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {sLoading ? (
              <Skeleton className="h-8 w-16" />
            ) : (
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-primary font-display">
                  {sessions?.length ?? 0}
                </span>
                <Activity className="h-5 w-5 text-muted-foreground mb-1" />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Active Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-accent-foreground font-display">
                {sessions?.filter((s) => {
                  const d = new Date(Number(s.date) / 1_000_000);
                  const today = new Date();
                  return d.toDateString() === today.toDateString();
                }).length ?? 0}
              </span>
              <Zap className="h-5 w-5 text-muted-foreground mb-1" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Sessions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" />
                Recent Sessions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {sLoading ? (
                ["a", "b", "c"].map((sk) => (
                  <Skeleton key={sk} className="h-12 w-full" />
                ))
              ) : recentSessions.length === 0 ? (
                <div
                  className="text-center py-6 text-muted-foreground text-sm"
                  data-ocid="dashboard.sessions.empty_state"
                >
                  No sessions yet. Start by adding a patient.
                </div>
              ) : (
                recentSessions.map((session, idx) => {
                  const patient = patients?.find(
                    (p) => p.id === session.patientId,
                  );
                  const d = new Date(Number(session.date) / 1_000_000);
                  return (
                    <Link
                      key={session.id}
                      to="/patients/$patientId"
                      params={{ patientId: session.patientId }}
                      className="flex items-center justify-between p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                      data-ocid={`dashboard.session.item.${idx + 1}`}
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {patient?.name ?? "Unknown"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {d.toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-1 flex-wrap justify-end max-w-[120px]">
                        {session.modalities.slice(0, 2).map((m) => (
                          <Badge
                            key={m.__kind__}
                            variant="secondary"
                            className="text-xs px-1.5 py-0"
                          >
                            {MODALITY_LABELS[m.__kind__] ?? m.__kind__}
                          </Badge>
                        ))}
                      </div>
                    </Link>
                  );
                })
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Patients */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-base flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Recent Patients
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {pLoading ? (
                ["a", "b", "c"].map((sk) => (
                  <Skeleton key={sk} className="h-12 w-full" />
                ))
              ) : recentPatients.length === 0 ? (
                <div
                  className="text-center py-6"
                  data-ocid="dashboard.patients.empty_state"
                >
                  <p className="text-muted-foreground text-sm mb-3">
                    No patients registered yet.
                  </p>
                  <Button
                    asChild
                    size="sm"
                    data-ocid="dashboard.add_patient.button"
                  >
                    <Link to="/patients">Add First Patient</Link>
                  </Button>
                </div>
              ) : (
                recentPatients.map((patient, idx) => (
                  <Link
                    key={patient.id}
                    to="/patients/$patientId"
                    params={{ patientId: patient.id }}
                    className="flex items-center justify-between p-3 rounded-md bg-muted/50 hover:bg-muted transition-colors"
                    data-ocid={`dashboard.patient.item.${idx + 1}`}
                  >
                    <div>
                      <p className="text-sm font-medium">{patient.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Age {Number(patient.age)} · {patient.gender}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs capitalize ${DOSHA_COLORS[patient.constitution] ?? ""}`}
                    >
                      {patient.constitution}
                    </Badge>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="border-accent/30 bg-card">
          <CardContent className="pt-4">
            <div className="flex items-start gap-4">
              <CalendarDays className="h-5 w-5 text-accent-foreground mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground mb-1">
                  Russian Quantum Bio-Photonic Protocol
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Integrated platform combining PMA pulse analysis,
                  Bio-Reasonanz Laser Pulse Scanning, Space Medicine thermal IR
                  imaging, Five Elements TCM, and Vedic bio-photonic protocols
                  for comprehensive constitutional assessment.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
