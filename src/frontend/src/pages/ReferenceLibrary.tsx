import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";

const TABS = [
  { id: "pulse", label: "Pulse Diagnosis" },
  { id: "five", label: "Five Elements" },
  { id: "trigrams", label: "Eight Trigrams" },
  { id: "iching", label: "I Ching" },
  { id: "acupuncture", label: "Acupuncture" },
  { id: "pma", label: "PMA Guide" },
];

export default function ReferenceLibrary() {
  return (
    <div className="p-6 space-y-5 h-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-2xl">Reference Library</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Clinical reference charts for consultation — Quantum Bio-Photonic &
          TCM systems
        </p>
      </motion.div>

      <Tabs defaultValue="pulse" className="flex-1 flex flex-col min-h-0">
        <TabsList className="bg-muted flex-wrap h-auto gap-1 p-1 mb-4">
          {TABS.map((t) => (
            <TabsTrigger
              key={t.id}
              value={t.id}
              className="text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              data-ocid={`reference.${t.id}.tab`}
            >
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <ScrollArea className="flex-1">
          {/* Pulse Diagnosis */}
          <TabsContent value="pulse">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <Card className="border-border bg-card">
                <CardContent className="pt-5 space-y-4">
                  <div>
                    <h2 className="font-display text-lg text-primary mb-1">
                      Wrist Pulse Diagnosis (Nadi Pariksha)
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The three positions (Distal / Middle / Proximal) on each
                      wrist correspond to specific organ meridians. Right hand
                      reflects Yang organs; Left hand reflects Yin organs. Depth
                      (superficial/deep) and quality of the pulse indicates
                      constitutional balance or imbalance.
                    </p>
                  </div>
                  <img
                    src="/assets/uploads/images-1--1.jpg"
                    alt="Wrist Pulse Diagnosis Map"
                    className="w-full max-w-2xl mx-auto rounded-lg border border-border object-contain"
                  />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 rounded-md bg-muted/40">
                      <p className="font-medium mb-2 text-primary">
                        Right Wrist
                      </p>
                      <ul className="space-y-1 text-muted-foreground text-xs">
                        <li>
                          <span className="text-foreground">Distal (Cun):</span>{" "}
                          Lung / Large Intestine
                        </li>
                        <li>
                          <span className="text-foreground">
                            Middle (Guan):
                          </span>{" "}
                          Spleen-Pancreas / Stomach
                        </li>
                        <li>
                          <span className="text-foreground">
                            Proximal (Chi):
                          </span>{" "}
                          Pericardium / Triple Energizer
                        </li>
                      </ul>
                    </div>
                    <div className="p-3 rounded-md bg-muted/40">
                      <p className="font-medium mb-2 text-primary">
                        Left Wrist
                      </p>
                      <ul className="space-y-1 text-muted-foreground text-xs">
                        <li>
                          <span className="text-foreground">Distal (Cun):</span>{" "}
                          Heart / Small Intestine
                        </li>
                        <li>
                          <span className="text-foreground">
                            Middle (Guan):
                          </span>{" "}
                          Liver / Gallbladder
                        </li>
                        <li>
                          <span className="text-foreground">
                            Proximal (Chi):
                          </span>{" "}
                          Kidney / Bladder
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-3 rounded-md bg-accent/15 border border-accent/30">
                    <p className="text-xs text-accent-foreground">
                      <strong>PMA Integration:</strong> The Russian PMA system
                      cross-references pulse quality with bio-photonic field
                      measurements to provide quantitative Qi values for each
                      meridian pair.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Five Elements */}
          <TabsContent value="five">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <Card className="border-border bg-card">
                <CardContent className="pt-5 space-y-4">
                  <h2 className="font-display text-lg text-primary">
                    Five Elements — Wu Xing & Diurnal Cycle
                  </h2>
                  <img
                    src="/assets/uploads/Screenshot_20260308_094431-3.jpg"
                    alt="Five Elements Chart"
                    className="w-full max-w-2xl mx-auto rounded-lg border border-border object-contain"
                  />
                  <div className="grid grid-cols-5 gap-2 text-xs">
                    {[
                      {
                        el: "Wood",
                        color: "text-chart-3",
                        organs: "Liver / GB",
                        emotion: "Anger",
                        season: "Spring",
                        time: "23–03h",
                      },
                      {
                        el: "Fire",
                        color: "text-chart-2",
                        organs: "Heart / SI",
                        emotion: "Joy",
                        season: "Summer",
                        time: "11–15h",
                      },
                      {
                        el: "Earth",
                        color: "text-chart-5",
                        organs: "Spleen / ST",
                        emotion: "Worry",
                        season: "Late Summer",
                        time: "07–11h",
                      },
                      {
                        el: "Metal",
                        color: "text-foreground",
                        organs: "Lung / LI",
                        emotion: "Grief",
                        season: "Autumn",
                        time: "03–07h",
                      },
                      {
                        el: "Water",
                        color: "text-chart-1",
                        organs: "Kidney / BL",
                        emotion: "Fear",
                        season: "Winter",
                        time: "15–19h",
                      },
                    ].map(({ el, color, organs, emotion, season, time }) => (
                      <div
                        key={el}
                        className="p-2 rounded bg-muted/40 text-center"
                      >
                        <p className={`font-bold ${color}`}>{el}</p>
                        <p className="text-muted-foreground mt-1">{organs}</p>
                        <p className="text-muted-foreground">{emotion}</p>
                        <p className="text-muted-foreground">{season}</p>
                        <p className="text-muted-foreground">{time}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Eight Trigrams */}
          <TabsContent value="trigrams">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <Card className="border-border bg-card">
                <CardContent className="pt-5 space-y-4">
                  <h2 className="font-display text-lg text-primary">
                    Eight Trigrams (Ba Gua) — Vedic Integration
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    The Ba Gua (Eight Trigrams) of the I Ching correspond to the
                    eight directional energies and body zones. In the Vedic
                    integration system, these map to the Navagraha (nine
                    planets) and Chakra system, creating a unified bio-energetic
                    diagnostic framework.
                  </p>
                  <img
                    src="/assets/uploads/Screenshot_20260312_081505-15.jpg"
                    alt="Eight Trigrams with Vedic Integration"
                    className="w-full max-w-2xl mx-auto rounded-lg border border-border object-contain"
                  />
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 rounded-md bg-muted/40">
                      <p className="font-medium mb-2 text-primary">
                        Ba Gua Correspondences
                      </p>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        <li>☰ Qian — Heaven, Father, Head/Lungs</li>
                        <li>☷ Kun — Earth, Mother, Abdomen/Spleen</li>
                        <li>☳ Zhen — Thunder, First Son, Liver/Feet</li>
                        <li>
                          ☴ Xun — Wind, First Daughter, Gallbladder/Thighs
                        </li>
                        <li>☵ Kan — Water, Second Son, Kidneys/Ears</li>
                        <li>☲ Li — Fire, Second Daughter, Heart/Eyes</li>
                        <li>☶ Gen — Mountain, Third Son, Spine/Hands</li>
                        <li>☱ Dui — Lake, Third Daughter, Lungs/Mouth</li>
                      </ul>
                    </div>
                    <div className="p-3 rounded-md bg-muted/40">
                      <p className="font-medium mb-2 text-primary">
                        Vedic Chakra Mapping
                      </p>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        <li>Muladhara ↔ Earth (Kun) — Root stability</li>
                        <li>Svadhisthana ↔ Water (Kan) — Fluidity</li>
                        <li>Manipura ↔ Fire (Li) — Transformation</li>
                        <li>Anahata ↔ Wind (Xun) — Circulation</li>
                        <li>Vishuddha ↔ Thunder (Zhen) — Expression</li>
                        <li>Ajna ↔ Mountain (Gen) — Perception</li>
                        <li>Sahasrara ↔ Heaven (Qian) — Consciousness</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* I Ching */}
          <TabsContent value="iching">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <Card className="border-border bg-card">
                <CardContent className="pt-5 space-y-4">
                  <h2 className="font-display text-lg text-primary">
                    I Ching — 64 Hexagrams
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    The 64 hexagrams encode all possible states of yin-yang
                    transformation across six levels. In bio-photonic diagnosis,
                    hexagram patterns correlate with cellular coherence states.
                  </p>
                  <img
                    src="/assets/uploads/Screenshot_20260310_142809-14.jpg"
                    alt="I Ching 64 Hexagram Table"
                    className="w-full rounded-lg border border-border object-contain"
                  />
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Acupuncture Systems */}
          <TabsContent value="acupuncture">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <Card className="border-border bg-card">
                <CardContent className="pt-5 space-y-4">
                  <h2 className="font-display text-lg text-primary">
                    Acupuncture Systems
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Integrated acupuncture systems including Traditional
                    Chinese, Korean Hand Therapy, Auriculotherapy, and Master
                    Tung lineage — cross-referenced with Trigram energetics.
                  </p>
                  <img
                    src="/assets/uploads/InCollage_20260319_050835977-18.jpg"
                    alt="Comprehensive Acupuncture Systems"
                    className="w-full rounded-lg border border-border object-contain"
                  />
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* PMA Guide */}
          <TabsContent value="pma">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <Card className="border-border bg-card">
                <CardContent className="pt-5 space-y-4">
                  <h2 className="font-display text-lg text-primary">
                    PMA Software Guide
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    The Russian PMA (Pulse/Meridian Analysis) software provides
                    three main analytical views: Qi Circulation across
                    meridians, TnDosha constitutional balance, and Acid-Base
                    homeostasis.
                  </p>

                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-chart-1" />
                        <h3 className="font-medium text-sm">
                          TnDosha Chart — Constitutional Analysis
                        </h3>
                      </div>
                      <img
                        src="/assets/uploads/20260314_201037-6.jpg"
                        alt="TnDosha Chart"
                        className="w-full rounded-lg border border-border object-contain max-h-80"
                      />
                      <p className="text-xs text-muted-foreground">
                        Shows Pitta, Kapha, and Vata energy distribution across
                        12 meridians. Bars above baseline indicate excess; below
                        indicate deficiency. Constitutional type (Prakriti) is
                        derived from the dominant pattern.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-chart-3" />
                        <h3 className="font-medium text-sm">
                          Qi Circulation & Meridians Balance
                        </h3>
                      </div>
                      <img
                        src="/assets/uploads/20260314_200709-13.jpg"
                        alt="Qi Circulation Chart"
                        className="w-full rounded-lg border border-border object-contain max-h-80"
                      />
                      <p className="text-xs text-muted-foreground">
                        Line graph showing Qi flow across all 12 meridians in
                        the diurnal cycle order. The ideal pattern shows smooth
                        sinusoidal flow; irregularities indicate blockages or
                        deficiencies in specific organ systems.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-chart-5" />
                        <h3 className="font-medium text-sm">
                          Acid-Base Balance
                        </h3>
                      </div>
                      <img
                        src="/assets/uploads/20260314_201241-9.jpg"
                        alt="Acid-Base Balance Chart"
                        className="w-full rounded-lg border border-border object-contain max-h-80"
                      />
                      <p className="text-xs text-muted-foreground">
                        Displays the pH regulatory capacity of each meridian
                        system. Positive values indicate alkaline tendency;
                        negative values indicate acidic tendency. The central
                        reference line represents ideal physiological balance
                        (pH 7.4).
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  );
}
