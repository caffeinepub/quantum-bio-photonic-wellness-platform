import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ChevronRight, PlusCircle, Search, User } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  DoshaType,
  Gender,
  useCreatePatient,
  useGetAllPatients,
} from "../hooks/useQueries";

const DOSHA_BADGE: Record<string, string> = {
  vata: "border-chart-4 text-chart-4",
  pitta: "border-chart-2 text-chart-2",
  kapha: "border-chart-3 text-chart-3",
};

export default function Patients() {
  const { data: patients, isLoading } = useGetAllPatients();
  const createPatient = useCreatePatient();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: Gender.male as Gender,
    contact: "",
    constitution: DoshaType.vata as DoshaType,
  });

  const filtered = (patients ?? []).filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.age) {
      toast.error("Name and age are required");
      return;
    }
    await createPatient.mutateAsync({
      id: crypto.randomUUID(),
      name: form.name.trim(),
      age: BigInt(form.age),
      gender: form.gender,
      contact: form.contact.trim(),
      constitution: form.constitution,
    });
    toast.success(`Patient ${form.name} added`);
    setOpen(false);
    setForm({
      name: "",
      age: "",
      gender: Gender.male,
      contact: "",
      constitution: DoshaType.vata,
    });
  };

  return (
    <div className="p-6 space-y-5">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="font-display text-2xl">Patients</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {patients?.length ?? 0} registered patients
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-primary text-primary-foreground"
              data-ocid="patients.open_modal_button"
            >
              <PlusCircle className="h-4 w-4 mr-2" />
              Add Patient
            </Button>
          </DialogTrigger>
          <DialogContent
            className="bg-card border-border sm:max-w-md"
            data-ocid="patients.dialog"
          >
            <DialogHeader>
              <DialogTitle className="font-display">New Patient</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label htmlFor="p-name">Full Name *</Label>
                <Input
                  id="p-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  placeholder="Dr. Patel, Maria Santos…"
                  className="bg-input border-border"
                  data-ocid="patients.input"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="p-age">Age *</Label>
                  <Input
                    id="p-age"
                    type="number"
                    min={1}
                    max={120}
                    value={form.age}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, age: e.target.value }))
                    }
                    placeholder="45"
                    className="bg-input border-border"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Gender</Label>
                  <Select
                    value={form.gender}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, gender: v as Gender }))
                    }
                  >
                    <SelectTrigger
                      className="bg-input border-border"
                      data-ocid="patients.select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover">
                      <SelectItem value={Gender.male}>Male</SelectItem>
                      <SelectItem value={Gender.female}>Female</SelectItem>
                      <SelectItem value={Gender.other}>Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="p-contact">Contact</Label>
                <Input
                  id="p-contact"
                  value={form.contact}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, contact: e.target.value }))
                  }
                  placeholder="Phone or email"
                  className="bg-input border-border"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Prakriti Constitution</Label>
                <Select
                  value={form.constitution}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, constitution: v as DoshaType }))
                  }
                >
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    <SelectItem value={DoshaType.vata}>
                      Vata — Air/Ether
                    </SelectItem>
                    <SelectItem value={DoshaType.pitta}>
                      Pitta — Fire/Water
                    </SelectItem>
                    <SelectItem value={DoshaType.kapha}>
                      Kapha — Earth/Water
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="ghost"
                onClick={() => setOpen(false)}
                data-ocid="patients.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={createPatient.isPending}
                className="bg-primary text-primary-foreground"
                data-ocid="patients.submit_button"
              >
                {createPatient.isPending ? "Saving…" : "Add Patient"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search patients…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 bg-input border-border"
          data-ocid="patients.search_input"
        />
      </div>

      {/* Patient list */}
      {isLoading ? (
        <div className="space-y-2" data-ocid="patients.loading_state">
          {["a", "b", "c", "d", "e"].map((sk) => (
            <Skeleton key={sk} className="h-16 w-full rounded-md" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card className="border-border bg-card">
          <CardContent
            className="py-12 text-center"
            data-ocid="patients.empty_state"
          >
            <User className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">
              {search
                ? "No patients match your search."
                : "No patients yet. Add your first patient."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-2">
          {filtered.map((patient, idx) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.04 }}
              data-ocid={`patients.item.${idx + 1}`}
            >
              <Link
                to="/patients/$patientId"
                params={{ patientId: patient.id }}
                className="flex items-center justify-between p-4 rounded-md bg-card border border-border hover:border-primary/40 hover:bg-card/80 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center">
                    <span className="text-primary font-medium text-sm">
                      {patient.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Age {Number(patient.age)} · {patient.gender} ·{" "}
                      {patient.contact}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={`text-xs capitalize ${DOSHA_BADGE[patient.constitution] ?? ""}`}
                  >
                    {patient.constitution}
                  </Badge>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
