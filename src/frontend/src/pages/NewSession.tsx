import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Loader2, PlusCircle, Upload, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import {
  Meridian,
  useCreateSession,
  useGetAllPatients,
} from "../hooks/useQueries";
import type { MeridianReading, ThermalImage } from "../hooks/useQueries";

type ModalityKey =
  | "pma"
  | "laser"
  | "thermalScan"
  | "acupuncture"
  | "massage"
  | "meditation"
  | "nutritionalCounseling"
  | "other";

const MODALITY_OPTIONS: { key: ModalityKey; label: string }[] = [
  { key: "pma", label: "PMA Scan" },
  { key: "laser", label: "Bio-Reasonanz Laser" },
  { key: "thermalScan", label: "Thermal IR Scan" },
  { key: "acupuncture", label: "Acupuncture" },
  { key: "massage", label: "Massage Therapy" },
  { key: "meditation", label: "Meditation" },
  { key: "nutritionalCounseling", label: "Nutritional Counseling" },
  { key: "other", label: "Other" },
];

const MERIDIANS_LIST = [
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
  gb: "GB – Gallbladder",
  lr: "LR – Liver",
  st: "ST – Stomach",
  sp: "SP – Spleen",
  bl: "BL – Bladder",
  ki: "KI – Kidney",
  si: "SI – Small Intestine",
  ht: "HT – Heart",
  li: "LI – Large Intestine",
  lu: "LU – Lung",
  te: "TE – Triple Energizer",
  pc: "PC – Pericardium",
};

type MeridianData = Record<string, MeridianReading>;

function buildModality(key: ModalityKey, otherText: string) {
  if (key === "other") return { __kind__: "other" as const, other: otherText };
  if (key === "pma") return { __kind__: "pma" as const, pma: null };
  if (key === "laser") return { __kind__: "laser" as const, laser: null };
  if (key === "thermalScan")
    return { __kind__: "thermalScan" as const, thermalScan: null };
  if (key === "acupuncture")
    return { __kind__: "acupuncture" as const, acupuncture: null };
  if (key === "massage") return { __kind__: "massage" as const, massage: null };
  if (key === "meditation")
    return { __kind__: "meditation" as const, meditation: null };
  return {
    __kind__: "nutritionalCounseling" as const,
    nutritionalCounseling: null,
  };
}

const defaultReading = (): MeridianReading => ({
  qiValue: 50,
  pitta: 50,
  kapha: 50,
  vata: 50,
  acidBase: 0,
});

export default function NewSession() {
  const { patientId: preselectedPatientId } = useSearch({
    from: "/_layout/sessions/new",
  });
  const navigate = useNavigate();
  const { data: patients } = useGetAllPatients();
  const createSession = useCreateSession();

  const [patientId, setPatientId] = useState(preselectedPatientId ?? "");
  const [date, setDate] = useState(
    () => new Date().toISOString().split("T")[0],
  );
  const [selectedModalities, setSelectedModalities] = useState<
    Set<ModalityKey>
  >(new Set(["pma"]));
  const [otherText, setOtherText] = useState("");
  const [meridianData, setMeridianData] = useState<MeridianData>(() =>
    Object.fromEntries(MERIDIANS_LIST.map((m) => [m, defaultReading()])),
  );
  const [notes, setNotes] = useState("");
  const [protocol, setProtocol] = useState("");
  const [thermalImages, setThermalImages] = useState<ThermalImage[]>([]);
  const [uploadingThermal, setUploadingThermal] = useState(false);
  const [newZone, setNewZone] = useState("");
  const [newTemp, setNewTemp] = useState("");

  const toggleModality = (key: ModalityKey) => {
    setSelectedModalities((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const updateMeridian = (
    meridian: string,
    field: keyof MeridianReading,
    value: number,
  ) => {
    setMeridianData((prev) => ({
      ...prev,
      [meridian]: { ...prev[meridian], [field]: value },
    }));
  };

  const handleThermalUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file || !newZone.trim()) {
      toast.error("Enter a body zone label first");
      return;
    }
    setUploadingThermal(true);
    try {
      const ab = await file.arrayBuffer();
      const bytes = new Uint8Array(ab);
      const blob = ExternalBlob.fromBytes(bytes);
      const tempReadings = newTemp
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => {
          const [zone, temp] = t.split(":").map((s) => s.trim());
          return {
            zone: zone ?? t,
            temperature: Number.parseFloat(temp ?? "0") || 0,
          };
        });
      setThermalImages((prev) => [
        ...prev,
        {
          imageRef: blob,
          bodyZone: newZone.trim(),
          temperatureReadings: tempReadings,
        },
      ]);
      setNewZone("");
      setNewTemp("");
      toast.success("Thermal image added");
    } catch {
      toast.error("Failed to process image");
    } finally {
      setUploadingThermal(false);
    }
  };

  const handleSubmit = async () => {
    if (!patientId) {
      toast.error("Select a patient");
      return;
    }
    if (selectedModalities.size === 0) {
      toast.error("Select at least one modality");
      return;
    }
    const modalities = Array.from(selectedModalities).map((k) =>
      buildModality(k, otherText),
    );
    const meridianReadings: [Meridian, MeridianReading][] = MERIDIANS_LIST.map(
      (m) => [m, meridianData[m]],
    );
    const dateMs = new Date(date).getTime();
    const dateNs = BigInt(dateMs) * 1_000_000n;

    await createSession.mutateAsync({
      sessionId: crypto.randomUUID(),
      patientId,
      date: dateNs,
      modalities,
      notes,
      protocol,
      meridianReadings,
      thermalImages,
    });
    toast.success("Session logged successfully");
    navigate({ to: "/patients/$patientId", params: { patientId } });
  };

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl">New Session</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Log a clinical session with scan data and meridian readings
        </p>
      </motion.div>

      {/* Patient + Date */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-base">
            Patient & Date
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label>Patient *</Label>
            <Select value={patientId} onValueChange={setPatientId}>
              <SelectTrigger
                className="bg-input border-border"
                data-ocid="session.select"
              >
                <SelectValue placeholder="Select patient…" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {(patients ?? []).map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name} — {p.constitution}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="session-date">Session Date *</Label>
            <Input
              id="session-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-input border-border"
              data-ocid="session.input"
            />
          </div>
        </CardContent>
      </Card>

      {/* Modalities */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-base">
            Modalities Used
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {MODALITY_OPTIONS.map(({ key, label }) => (
              <div key={key} className="flex items-center gap-2">
                <Checkbox
                  id={`mod-${key}`}
                  checked={selectedModalities.has(key)}
                  onCheckedChange={() => toggleModality(key)}
                  data-ocid={`session.${key}.checkbox`}
                />
                <label
                  htmlFor={`mod-${key}`}
                  className="text-sm cursor-pointer"
                >
                  {label}
                </label>
              </div>
            ))}
          </div>
          {selectedModalities.has("other") && (
            <Input
              className="mt-3 bg-input border-border"
              placeholder="Describe other modality…"
              value={otherText}
              onChange={(e) => setOtherText(e.target.value)}
            />
          )}
        </CardContent>
      </Card>

      {/* Meridian readings table */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-base">
            Meridian Readings
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Enter values 0–100. Acid-Base range: −100 to +100
          </p>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm" data-ocid="session.table">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 pr-3 text-muted-foreground text-xs font-medium w-40">
                  Meridian
                </th>
                {["Qi", "Pitta", "Kapha", "Vata", "Acid-Base"].map((col) => (
                  <th
                    key={col}
                    className="text-center py-2 px-1 text-muted-foreground text-xs font-medium"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MERIDIANS_LIST.map((m) => (
                <tr
                  key={m}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-1.5 pr-3">
                    <span className="text-xs">{MERIDIAN_LABELS[m]}</span>
                  </td>
                  {(
                    [
                      ["qiValue", "text-chart-1"],
                      ["pitta", "text-chart-2"],
                      ["kapha", "text-chart-3"],
                      ["vata", "text-chart-4"],
                      ["acidBase", "text-chart-5"],
                    ] as [keyof MeridianReading, string][]
                  ).map(([field, color]) => (
                    <td key={field} className="px-1 py-1">
                      <input
                        type="number"
                        min={field === "acidBase" ? -100 : 0}
                        max={100}
                        step={1}
                        value={meridianData[m][field]}
                        onChange={(e) =>
                          updateMeridian(
                            m,
                            field,
                            Number.parseFloat(e.target.value) || 0,
                          )
                        }
                        className={`w-14 text-center text-xs rounded border border-border bg-input px-1 py-1 ${color} focus:outline-none focus:ring-1 focus:ring-ring`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Thermal images */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-base">
            Thermal Scan Images
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="thermal-zone">Body Zone Label</Label>
              <Input
                id="thermal-zone"
                value={newZone}
                onChange={(e) => setNewZone(e.target.value)}
                placeholder="e.g. Left Shoulder"
                className="bg-input border-border text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="thermal-temps">Temperature Readings</Label>
              <Input
                id="thermal-temps"
                value={newTemp}
                onChange={(e) => setNewTemp(e.target.value)}
                placeholder="Shoulder: 36.5, Neck: 37.2"
                className="bg-input border-border text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="thermal-file">Upload Image</Label>
              <label
                htmlFor="thermal-file"
                className="flex items-center gap-2 px-3 py-2 rounded-md border border-dashed border-border text-xs text-muted-foreground cursor-pointer hover:border-primary/50 hover:text-foreground transition-colors"
                data-ocid="session.upload_button"
              >
                {uploadingThermal ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                {uploadingThermal ? "Processing…" : "Choose file"}
              </label>
              <input
                id="thermal-file"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleThermalUpload}
                data-ocid="session.dropzone"
              />
            </div>
          </div>

          {thermalImages.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {thermalImages.map((img) => (
                <div key={img.bodyZone} className="relative">
                  <Badge variant="secondary" className="pr-6">
                    {img.bodyZone}
                  </Badge>
                  <button
                    type="button"
                    onClick={() =>
                      setThermalImages((prev) =>
                        prev.filter((t) => t.bodyZone !== img.bodyZone),
                      )
                    }
                    className="absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-destructive"
                    data-ocid="session.delete_button.1"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notes & Protocol */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-base">
            Clinical Notes & Protocol
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="session-notes">Session Notes</Label>
            <Textarea
              id="session-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Observations, patient feedback, scan findings…"
              className="bg-input border-border min-h-24 resize-none"
              data-ocid="session.textarea"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="session-protocol">Treatment Protocol</Label>
            <Textarea
              id="session-protocol"
              value={protocol}
              onChange={(e) => setProtocol(e.target.value)}
              placeholder="Protocol applied, acupoints selected, laser parameters, frequency settings…"
              className="bg-input border-border min-h-24 resize-none"
            />
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex justify-end gap-3 pb-6">
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/patients" })}
          data-ocid="session.cancel_button"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={createSession.isPending}
          className="bg-primary text-primary-foreground min-w-36"
          data-ocid="session.submit_button"
        >
          {createSession.isPending ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving…
            </>
          ) : (
            <>
              <PlusCircle className="h-4 w-4 mr-2" /> Log Session
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
