import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  PlusCircle,
  Thermometer,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useGetPatient, useGetSessionsByPatient } from "../hooks/useQueries";
import type { MeridianReading, SessionLog } from "../hooks/useQueries";
import { Meridian } from "../hooks/useQueries";

const MERIDIAN_ORDER = [
  Meridian.gb,
  Meridian.lr,
  Meridian.st,
  Meridian.sp,
  Meridian.bl,
  Meridian.ki,
  Meridian.si,
  Meridian.ht,
  Meridian.li,
  Meridian.lu,
  Meridian.te,
  Meridian.pc,
];

const MERIDIAN_LABELS: Record<string, string> = {
  gb: "GB",
  lr: "LR",
  st: "ST",
  sp: "SP",
  bl: "BL",
  ki: "KI",
  si: "SI",
  ht: "HT",
  li: "LI",
  lu: "LU",
  te: "TE",
  pc: "PC",
};

const MODALITY_LABELS: Record<string, string> = {
  pma: "PMA Scan",
  laser: "Laser",
  thermalScan: "Thermal",
  acupuncture: "Acupuncture",
  massage: "Massage",
  meditation: "Meditation",
  nutritionalCounseling: "Nutrition",
  other: "Other",
};

const DOSHA_BADGE: Record<string, string> = {
  vata: "border-chart-4 text-chart-4",
  pitta: "border-chart-2 text-chart-2",
  kapha: "border-chart-3 text-chart-3",
};

function buildChartData(meridianReadings: [string, MeridianReading][]) {
  return MERIDIAN_ORDER.map((m) => {
    const reading = meridianReadings.find(([k]) => k === m);
    const r = reading?.[1];
    return {
      name: MERIDIAN_LABELS[m],
      Qi: r?.qiValue ?? 0,
      Pitta: r?.pitta ?? 0,
      Kapha: r?.kapha ?? 0,
      Vata: r?.vata ?? 0,
      "Acid-Base": r?.acidBase ?? 0,
    };
  });
}

function SessionCard({ session, idx }: { session: SessionLog; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const d = new Date(Number(session.date) / 1_000_000);
  const chartData = buildChartData(
    session.meridianReadings as [string, MeridianReading][],
  );
  const hasReadings = session.meridianReadings.length > 0;

  const yangMeridians = [
    Meridian.gb,
    Meridian.st,
    Meridian.bl,
    Meridian.si,
    Meridian.li,
    Meridian.te,
  ];
  const yinMeridians = [
    Meridian.lr,
    Meridian.sp,
    Meridian.ki,
    Meridian.ht,
    Meridian.lu,
    Meridian.pc,
  ];
  const readings = session.meridianReadings as [string, MeridianReading][];
  const yangQi =
    yangMeridians.reduce((sum, m) => {
      const r = readings.find(([k]) => k === m);
      return sum + (r?.[1].qiValue ?? 0);
    }, 0) / 6;
  const yinQi =
    yinMeridians.reduce((sum, m) => {
      const r = readings.find(([k]) => k === m);
      return sum + (r?.[1].qiValue ?? 0);
    }, 0) / 6;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05 }}
      data-ocid={`session.item.${idx + 1}`}
    >
      <Card className="border-border bg-card">
        <CardHeader
          className="pb-2 cursor-pointer"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">
                {d.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <div className="flex gap-1 mt-1 flex-wrap">
                {session.modalities.map((m) => (
                  <Badge
                    key={m.__kind__}
                    variant="secondary"
                    className="text-xs px-1.5 py-0"
                  >
                    {MODALITY_LABELS[m.__kind__] ?? m.__kind__}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {hasReadings && (
                <div className="text-right text-xs text-muted-foreground">
                  <p>
                    Yang Qi:{" "}
                    <span className="text-chart-2">{yangQi.toFixed(1)}</span>
                  </p>
                  <p>
                    Yin Qi:{" "}
                    <span className="text-chart-1">{yinQi.toFixed(1)}</span>
                  </p>
                </div>
              )}
              {expanded ? (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          </div>
        </CardHeader>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <CardContent className="pt-0 space-y-5">
                <Separator className="bg-border" />

                {session.notes && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      Notes
                    </p>
                    <p className="text-sm">{session.notes}</p>
                  </div>
                )}

                {session.protocol && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">
                      Protocol
                    </p>
                    <p className="text-sm">{session.protocol}</p>
                  </div>
                )}

                {hasReadings && (
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                        Qi Circulation
                      </p>
                      <ResponsiveContainer width="100%" height={180}>
                        <LineChart
                          data={chartData}
                          margin={{ top: 4, right: 8, bottom: 4, left: -20 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="oklch(0.27 0.03 252)"
                          />
                          <XAxis
                            dataKey="name"
                            tick={{
                              fill: "oklch(0.62 0.022 250)",
                              fontSize: 11,
                            }}
                          />
                          <YAxis
                            domain={[0, 100]}
                            tick={{
                              fill: "oklch(0.62 0.022 250)",
                              fontSize: 10,
                            }}
                          />
                          <Tooltip
                            contentStyle={{
                              background: "oklch(0.17 0.022 256)",
                              border: "1px solid oklch(0.27 0.03 252)",
                              borderRadius: 6,
                              color: "oklch(0.93 0.012 250)",
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="Qi"
                            stroke="oklch(0.65 0.18 242)"
                            strokeWidth={2}
                            dot={{ fill: "oklch(0.65 0.18 242)", r: 3 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                        TnDosha Balance
                      </p>
                      <ResponsiveContainer width="100%" height={180}>
                        <BarChart
                          data={chartData}
                          margin={{ top: 4, right: 8, bottom: 4, left: -20 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="oklch(0.27 0.03 252)"
                          />
                          <XAxis
                            dataKey="name"
                            tick={{
                              fill: "oklch(0.62 0.022 250)",
                              fontSize: 11,
                            }}
                          />
                          <YAxis
                            domain={[0, 100]}
                            tick={{
                              fill: "oklch(0.62 0.022 250)",
                              fontSize: 10,
                            }}
                          />
                          <Tooltip
                            contentStyle={{
                              background: "oklch(0.17 0.022 256)",
                              border: "1px solid oklch(0.27 0.03 252)",
                              borderRadius: 6,
                              color: "oklch(0.93 0.012 250)",
                            }}
                          />
                          <Legend
                            wrapperStyle={{
                              fontSize: 11,
                              color: "oklch(0.62 0.022 250)",
                            }}
                          />
                          <Bar
                            dataKey="Pitta"
                            fill="oklch(0.68 0.2 30)"
                            radius={[2, 2, 0, 0]}
                          />
                          <Bar
                            dataKey="Kapha"
                            fill="oklch(0.70 0.18 158)"
                            radius={[2, 2, 0, 0]}
                          />
                          <Bar
                            dataKey="Vata"
                            fill="oklch(0.68 0.195 288)"
                            radius={[2, 2, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                        Acid-Base Balance
                      </p>
                      <ResponsiveContainer width="100%" height={150}>
                        <BarChart
                          data={chartData}
                          margin={{ top: 4, right: 8, bottom: 4, left: -20 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="oklch(0.27 0.03 252)"
                          />
                          <XAxis
                            dataKey="name"
                            tick={{
                              fill: "oklch(0.62 0.022 250)",
                              fontSize: 11,
                            }}
                          />
                          <YAxis
                            domain={[-100, 100]}
                            tick={{
                              fill: "oklch(0.62 0.022 250)",
                              fontSize: 10,
                            }}
                          />
                          <Tooltip
                            contentStyle={{
                              background: "oklch(0.17 0.022 256)",
                              border: "1px solid oklch(0.27 0.03 252)",
                              borderRadius: 6,
                              color: "oklch(0.93 0.012 250)",
                            }}
                          />
                          <ReferenceLine
                            y={0}
                            stroke="oklch(0.78 0.13 80)"
                            strokeDasharray="4 2"
                          />
                          <Bar
                            dataKey="Acid-Base"
                            fill="oklch(0.80 0.155 82)"
                            radius={[2, 2, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {session.thermalImages.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1">
                      <Thermometer className="h-3 w-3" /> Thermal Images
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {session.thermalImages.map((img) => (
                        <div key={img.bodyZone} className="space-y-1">
                          <img
                            src={img.imageRef.getDirectURL()}
                            alt={img.bodyZone}
                            className="w-full rounded-md border border-border object-cover max-h-48"
                          />
                          <p className="text-xs text-muted-foreground">
                            {img.bodyZone}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {img.temperatureReadings.map((t) => (
                              <Badge
                                key={`${t.zone}-${t.temperature}`}
                                variant="outline"
                                className="text-xs"
                              >
                                {t.zone}: {t.temperature}°C
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

export default function PatientDetail() {
  const { patientId } = useParams({ from: "/_layout/patients/$patientId" });
  const { data: patient, isLoading: pLoading } = useGetPatient(patientId);
  const { data: sessions, isLoading: sLoading } =
    useGetSessionsByPatient(patientId);

  const sortedSessions = [...(sessions ?? [])].sort((a, b) =>
    Number(b.date - a.date),
  );

  return (
    <div className="p-6 space-y-5">
      <div className="flex items-center gap-3">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="text-muted-foreground"
        >
          <Link to="/patients">
            <ChevronLeft className="h-4 w-4 mr-1" /> Patients
          </Link>
        </Button>
      </div>

      {pLoading ? (
        <Skeleton
          className="h-32 w-full rounded-md"
          data-ocid="patient_detail.loading_state"
        />
      ) : !patient ? (
        <Card className="border-border bg-card">
          <CardContent
            className="py-12 text-center text-muted-foreground"
            data-ocid="patient_detail.error_state"
          >
            Patient not found.
          </CardContent>
        </Card>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="border-primary/30 bg-card gold-glow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                    <span className="text-primary font-bold text-xl font-display">
                      {patient.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">
                      {patient.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Age {Number(patient.age)} · {patient.gender} ·{" "}
                      {patient.contact}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`capitalize ${DOSHA_BADGE[patient.constitution] ?? ""}`}
                  >
                    {patient.constitution} Prakriti
                  </Badge>
                  <Button
                    asChild
                    size="sm"
                    className="bg-primary text-primary-foreground"
                    data-ocid="patient_detail.new_session.button"
                  >
                    <Link to="/sessions/new" search={{ patientId: patient.id }}>
                      <PlusCircle className="h-4 w-4 mr-2" />
                      New Session
                    </Link>
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        </motion.div>
      )}

      <div>
        <h2 className="font-display text-lg mb-3">Session History</h2>
        {sLoading ? (
          <div
            className="space-y-2"
            data-ocid="patient_detail.sessions.loading_state"
          >
            {["a", "b", "c"].map((sk) => (
              <Skeleton key={sk} className="h-16 w-full" />
            ))}
          </div>
        ) : sortedSessions.length === 0 ? (
          <Card className="border-border bg-card">
            <CardContent
              className="py-10 text-center"
              data-ocid="patient_detail.sessions.empty_state"
            >
              <p className="text-muted-foreground text-sm mb-3">
                No sessions recorded yet.
              </p>
              {patient && (
                <Button
                  asChild
                  size="sm"
                  className="bg-primary text-primary-foreground"
                >
                  <Link to="/sessions/new" search={{ patientId: patient.id }}>
                    <PlusCircle className="h-4 w-4 mr-2" /> Log First Session
                  </Link>
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {sortedSessions.map((session, idx) => (
              <SessionCard key={session.id} session={session} idx={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
