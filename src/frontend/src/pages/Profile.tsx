import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Loader2, Save, UserCircle } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PracticionerRole } from "../backend";
import { useGetUserProfile, useSaveUserProfile } from "../hooks/useQueries";

const ROLE_LABELS: Record<PracticionerRole, string> = {
  [PracticionerRole.admin]: "Administrator",
  [PracticionerRole.practicioner]: "Practitioner",
  [PracticionerRole.nurse]: "Nurse",
  [PracticionerRole.assistant]: "Clinical Assistant",
};

export default function Profile() {
  const { data: profile, isLoading } = useGetUserProfile();
  const saveProfile = useSaveUserProfile();
  const [name, setName] = useState("");
  const [role, setRole] = useState<PracticionerRole>(
    PracticionerRole.practicioner,
  );

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setRole(profile.practitionerRole);
    }
  }, [profile]);

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    await saveProfile.mutateAsync({
      name: name.trim(),
      practitionerRole: role,
    });
    toast.success("Profile saved");
  };

  return (
    <div className="p-6 space-y-6 max-w-xl">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl">Practitioner Profile</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Your clinical identity and role settings
        </p>
      </motion.div>

      {isLoading ? (
        <Skeleton className="h-48 w-full" data-ocid="profile.loading_state" />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-border bg-card gold-glow">
            <CardHeader>
              <CardTitle className="font-display text-base flex items-center gap-2">
                <UserCircle className="h-5 w-5 text-primary" />
                Profile Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="profile-name">Full Name</Label>
                <Input
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. Natasha Volkova"
                  className="bg-input border-border"
                  data-ocid="profile.input"
                />
              </div>

              <div className="space-y-1.5">
                <Label>Practitioner Role</Label>
                <Select
                  value={role}
                  onValueChange={(v) => setRole(v as PracticionerRole)}
                >
                  <SelectTrigger
                    className="bg-input border-border"
                    data-ocid="profile.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    {Object.entries(ROLE_LABELS).map(([val, label]) => (
                      <SelectItem key={val} value={val}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-2">
                <Button
                  onClick={handleSave}
                  disabled={saveProfile.isPending}
                  className="w-full bg-primary text-primary-foreground"
                  data-ocid="profile.save_button"
                >
                  {saveProfile.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Saving…
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" /> Save Profile
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-accent/30 bg-card">
          <CardContent className="pt-4 space-y-3">
            <h3 className="font-display text-sm text-primary">
              Platform Modalities
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              {[
                "Russian PMA Pulse Analysis",
                "Bio-Reasonanz Laser Scanning",
                "Space Medicine Thermal IR",
                "Five Elements TCM",
                "Vedic Nadi Pariksha",
                "I Ching / Ba Gua Mapping",
                "Acupuncture Protocol",
                "Nutritional Counseling",
              ].map((m) => (
                <div key={m} className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  {m}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
