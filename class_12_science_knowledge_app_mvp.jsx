import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, BookOpen, FlaskConical, TestTubes, Calculator, Brain, Trophy, Timer, Home, CheckCircle2, Info, ListChecks, ArrowLeft, PlusCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

/**
 * Class 12 Science Knowledge App (MVP)
 * - Home: Daily knowledge, streak, quick links
 * - Explore: Subjects -> Chapters -> Important Questions
 * - Tests: Create quiz from MCQs, timer, instant results, explanations
 * - Progress: Saved locally (localStorage) – streak, scores, bookmarks
 * 
 * Design choices:
 * - Single-file React component, TailwindCSS, shadcn/ui, lucide-react
 * - All data mocked inline; can be swapped with API later
 * - Clean, rounded cards, grid layout, subtle motion
 */

// --------------------------- Mock Data --------------------------- //
const SUBJECTS = [
  { key: "physics", name: "Physics", icon: <Brain className="w-5 h-5" />, color: "bg-indigo-100 text-indigo-700" },
  { key: "chemistry", name: "Chemistry", icon: <FlaskConical className="w-5 h-5" />, color: "bg-rose-100 text-rose-700" },
  { key: "maths", name: "Mathematics", icon: <Calculator className="w-5 h-5" />, color: "bg-emerald-100 text-emerald-700" },
  { key: "biology", name: "Biology", icon: <TestTubes className="w-5 h-5" />, color: "bg-amber-100 text-amber-700" },
];

const CONTENT = {
  physics: {
    chapters: [
      {
        id: "phy-c1",
        name: "Electric Charges and Fields",
        summary: "Coulomb's law, electric field/flux, Gauss' law and applications.",
        important: [
          "State and derive Coulomb's inverse-square law. Define SI unit of charge.",
          "Explain electric flux and state Gauss' law. Give two applications.",
          "Find the electric field due to an infinite line charge at a distance r.",
          "Derive E-field of a uniformly charged spherical shell (inside/outside).",
          "Differentiate conductor vs. insulator. Define permittivity and its role.",
        ],
        mcqs: [
          {
            q: "Unit of permittivity (ε₀) in SI is",
            options: ["N m²/C²", "C²/N m²", "N/C", "C/N"],
            answer: 1,
            explain: "From Coulomb: F = 1/(4π ε₀) * q₁q₂/r² ⇒ ε₀ has units C²/(N·m²).",
          },
          {
            q: "Electric flux through a closed surface depends on",
            options: ["shape of surface", "charge enclosed", "area only", "medium only"],
            answer: 1,
            explain: "Gauss' law: Φ = Q_enclosed/ε₀ – independent of shape and size.",
          },
          {
            q: "Field inside a uniformly charged conductor (electrostatic) is",
            options: ["maximum", "zero", "uniform", "infinite"],
            answer: 1,
            explain: "Charges reside on outer surface; electrostatic equilibrium gives E=0 inside.",
          },
        ],
      },
      {
        id: "phy-c2",
        name: "Capacitance and Dielectrics",
        summary: "Capacitors, series/parallel, energy storage, dielectrics.",
        important: [
          "Derive capacitance of a parallel-plate capacitor with dielectric (κ).",
          "Explain series and parallel combinations with formulae and examples.",
          "Show energy stored in a capacitor and energy density in an electric field.",
        ],
        mcqs: [
          {
            q: "Capacitance of parallel plates is proportional to",
            options: ["plate area", "plate separation", "square of area", "inverse of dielectric"],
            answer: 0,
            explain: "C = κ ε₀ A / d ⇒ directly ∝ A and inversely ∝ d.",
          },
        ],
      },
    ],
  },
  chemistry: {
    chapters: [
      {
        id: "chem-c1",
        name: "Solutions",
        summary: "Concentration terms, Raoult's law, colligative properties.",
        important: [
          "Define molarity, molality, normality with units and conversion.",
          "State Raoult's law for ideal solutions; derive p_total = x_A p_A° + x_B p_B°.",
          "Explain elevation in boiling point with derivation: ΔT_b = K_b m.",
          "Numerical: Calculate molarity of NaCl when 5.85 g is dissolved to make 1 L.",
        ],
        mcqs: [
          {
            q: "Colligative properties depend primarily on",
            options: ["molar mass", "nature of solute", "number of particles", "color of solute"],
            answer: 2,
            explain: "Colligative properties depend on particle count irrespective of identity.",
          },
          {
            q: "For ideal solution, ΔH_mix is",
            options: ["positive", "negative", "zero", "temperature-dependent only"],
            answer: 2,
            explain: "Ideal mixing: no heat/volume change ⇒ ΔH_mix = 0.",
          },
        ],
      },
      {
        id: "chem-c2",
        name: "Electrochemistry",
        summary: "Galvanic cells, Nernst equation, conductance.",
        important: [
          "Write Nernst equation for a general redox reaction and define each term.",
          "Derive E_cell vs. concentration; calculate E for Daniell cell at non-standard conditions.",
          "Differentiate electrolytic vs. galvanic cells with diagrams.",
        ],
        mcqs: [
          {
            q: "At 298 K, the factor (0.0591/n) in Nernst equation is",
            options: ["unitless", "in volts", "in joules", "in siemens"],
            answer: 1,
            explain: "E (volts) = E° - (0.0591/n) log Q ⇒ coefficient has units of volts.",
          },
        ],
      },
    ],
  },
  maths: {
    chapters: [
      {
        id: "math-c1",
        name: "Integrals – Basics",
        summary: "Indefinite integrals, standard forms, substitution.",
        important: [
          "List standard integrals ∫x^n dx, ∫e^x dx, ∫1/x dx, ∫sin x dx, ∫cos x dx.",
          "Solve ∫(2x)/(x^2+1) dx using substitution.",
          "Evaluate ∫(1/(a^2+x^2)) dx and state result.",
        ],
        mcqs: [
          {
            q: "∫ e^x dx equals",
            options: ["x e^x + C", "e^x + C", "ln x + C", "x + C"],
            answer: 1,
            explain: "Derivative of e^x is e^x; integral is e^x + C.",
          },
        ],
      },
      {
        id: "math-c2",
        name: "Differential Equations – Intro",
        summary: "Order, degree, variable separable, linear DE.",
        important: [
          "Define order and degree with examples.",
          "Solve dy/dx = ky (variable separable) and give general solution.",
        ],
        mcqs: [
          {
            q: "Order of d³y/dx³ + y = 0 is",
            options: ["1", "2", "3", "Undefined"],
            answer: 2,
            explain: "Highest derivative is third order ⇒ order = 3.",
          },
        ],
      },
    ],
  },
  biology: {
    chapters: [
      {
        id: "bio-c1",
        name: "Human Reproduction",
        summary: "Gametogenesis, menstrual cycle, fertilisation.",
        important: [
          "Outline spermatogenesis with labelled stages.",
          "Describe menstrual cycle phases with hormones involved.",
          "Explain capacitation and fertilisation events.",
        ],
        mcqs: [
          {
            q: "Site of fertilisation in humans is usually",
            options: ["Uterus", "Ovary", "Ampulla of oviduct", "Vagina"],
            answer: 2,
            explain: "Fertilisation typically occurs at the ampullary–isthmic junction.",
          },
        ],
      },
      {
        id: "bio-c2",
        name: "Principles of Inheritance",
        summary: "Mendel's laws, linkage, mapping.",
        important: [
          "State and explain Mendel's law of segregation and independent assortment.",
          "Differentiate incomplete dominance vs. codominance with examples.",
        ],
        mcqs: [
          {
            q: "A dihybrid cross phenotypic ratio (Mendelian) is",
            options: ["9:3:3:1", "3:1", "1:2:1", "1:1:1:1"],
            answer: 0,
            explain: "For independent assortment in F2 generation.",
          },
        ],
      },
    ],
  },
};

const DAILY_KNOWLEDGE = [
  {
    title: "Quick Tip: Spaced Repetition",
    text: "Revise each chapter at 1, 3, 7, and 21-day intervals. Your recall skyrockets.",
  },
  { title: "Physics Nugget", text: "Field lines never intersect; if they did, E would have two directions." },
  { title: "Chem Hack", text: "Always write units in numericals; half of the errors are unit slips." },
  { title: "Maths Move", text: "Try reverse-differentiation to check indefinite integrals instantly." },
  { title: "Bio Byte", text: "Remember: mitochondria have their own DNA – maternal inheritance." },
];

// --------------------------- Utilities --------------------------- //
const ls = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
};

const useLocalState = (key, initial) => {
  const [state, setState] = useState(() => ls.get(key, initial));
  useEffect(() => ls.set(key, state), [key, state]);
  return [state, setState];
};

// --------------------------- Components --------------------------- //
function Header({ current, onNavigate }) {
  const tabs = [
    { key: "home", label: "Home", icon: <Home className="w-4 h-4" /> },
    { key: "explore", label: "Explore", icon: <BookOpen className="w-4 h-4" /> },
    { key: "tests", label: "Tests", icon: <Trophy className="w-4 h-4" /> },
    { key: "progress", label: "Progress", icon: <CheckCircle2 className="w-4 h-4" /> },
    { key: "about", label: "About", icon: <Info className="w-4 h-4" /> },
  ];
  return (
    <div className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-indigo-500 to-emerald-500" />
          <span className="font-bold text-lg">Class 12 Knowledge</span>
          <Badge className="ml-2" variant="secondary">MVP</Badge>
        </div>
        <div className="flex gap-2">
          {tabs.map((t) => (
            <Button
              key={t.key}
              variant={current === t.key ? "default" : "secondary"}
              onClick={() => onNavigate(t.key)}
              className="rounded-2xl"
            >
              <div className="flex items-center gap-2">{t.icon}<span>{t.label}</span></div>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomePage({ streak, onNavigate }) {
  const index = useMemo(() => {
    const dayNumber = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    return dayNumber % DAILY_KNOWLEDGE.length;
  }, []);
  const tip = DAILY_KNOWLEDGE[index];
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Brain className="w-5 h-5"/> Daily Knowledge</CardTitle>
            <CardDescription>Fresh bite-sized insight every day you visit.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-medium">{tip.title}</div>
            <p className="text-muted-foreground mt-1">{tip.text}</p>
            <div className="mt-4 flex items-center gap-2">
              <Badge variant="secondary"><Timer className="w-4 h-4 mr-1"/> Streak: {streak} day{streak===1?"":"s"}</Badge>
              <Button variant="outline" className="rounded-2xl" onClick={() => onNavigate("tests")}>Give a quick test</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-2">
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Quick Start</CardTitle>
            <CardDescription>Jump into a subject or browse important questions by chapter.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SUBJECTS.map((s) => (
                <Button key={s.key} className="justify-start h-auto rounded-2xl py-4" variant="secondary" onClick={() => onNavigate(`explore?subject=${s.key}`)}>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${s.color} mr-3`}>{s.icon}</div>
                  <div className="text-left">
                    <div className="font-semibold">{s.name}</div>
                    <div className="text-xs text-muted-foreground">Important Qs & Tests</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-3">
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Latest Additions</CardTitle>
            <CardDescription>New chapters, questions, and quizzes appear here.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>• Physics – Added \"Capacitance and Dielectrics\" quick quiz.</li>
              <li>• Chemistry – Refined \"Electrochemistry\" Nernst numericals.</li>
              <li>• Mathematics – New \"Differential Equations\" MCQs.</li>
            </ul>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function ExplorePage({ subjectKey, onOpenChapter }) {
  const [query, setQuery] = useState("");
  const subjects = subjectKey ? SUBJECTS.filter(s => s.key === subjectKey) : SUBJECTS;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
          <Input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search chapters or topics..." className="pl-9 rounded-2xl"/>
        </div>
      </div>

      {subjects.map((s) => {
        const chapters = CONTENT[s.key]?.chapters || [];
        const filtered = chapters.filter(c => (c.name+" "+c.summary).toLowerCase().includes(query.toLowerCase()));
        return (
          <Card key={s.key} className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${s.color}`}>{s.icon}</div>
                {s.name}
              </CardTitle>
              <CardDescription>Choose a chapter to see important questions & take a practice test.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-3">
                {filtered.map((c) => (
                  <button key={c.id} onClick={()=>onOpenChapter(s.key, c.id)} className="group text-left p-4 border rounded-2xl hover:shadow-sm transition">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-semibold">{c.name}</div>
                        <div className="text-sm text-muted-foreground mt-1">{c.summary}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition"/>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Badge variant="secondary">Important Qs</Badge>
                      <Badge variant="secondary">MCQ Test</Badge>
                    </div>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <div className="text-sm text-muted-foreground">No chapters match your search.</div>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function ChapterView({ subjectKey, chapterId, onBack, onStartQuiz, onBookmark }) {
  const subject = SUBJECTS.find(s => s.key === subjectKey);
  const chapter = CONTENT[subjectKey]?.chapters.find(c => c.id === chapterId);
  if (!subject || !chapter) return null;
  return (
    <div className="space-y-6">
      <Button variant="ghost" className="rounded-2xl" onClick={onBack}><ArrowLeft className="w-4 h-4 mr-2"/>Back</Button>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${subject.color}`}>{subject.icon}</div>
            {chapter.name}
          </CardTitle>
          <CardDescription>{chapter.summary}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary">Class 12</Badge>
            <Badge variant="secondary">{subject.name}</Badge>
            <Badge variant="secondary">Important</Badge>
          </div>
          <div className="space-y-2">
            {chapter.important.map((p, i) => (
              <div key={i} className="p-3 border rounded-2xl text-sm bg-muted/30 flex items-start gap-2">
                <ListChecks className="w-4 h-4 mt-0.5"/>
                <span>{p}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button className="rounded-2xl" onClick={() => onStartQuiz(subjectKey, chapterId)}>Start MCQ Test</Button>
            <Button variant="outline" className="rounded-2xl" onClick={() => onBookmark(subjectKey, chapterId)}>Bookmark</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Quiz({ subjectKey, chapterId, onExit, onFinish, settings }) {
  const chapter = CONTENT[subjectKey]?.chapters.find(c => c.id === chapterId);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(settings.timed ? settings.duration : null);

  const questions = useMemo(() => {
    const pool = chapter?.mcqs || [];
    const count = Math.min(settings.count, pool.length);
    const pick = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
    return pick;
  }, [subjectKey, chapterId, settings.count]);

  useEffect(() => {
    if (!settings.timed) return;
    if (timeLeft === 0) {
      // auto submit
      const score = questions.reduce((acc, q, i) => acc + ((answers[i] ?? -1) === q.answer ? 1 : 0), 0);
      onFinish({ score, total: questions.length, questions, answers });
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => (t ?? 0) - 1), 1000);
    return () => clearInterval(id);
  }, [settings.timed, timeLeft]);

  if (!chapter) return null;
  if (step >= questions.length) {
    const score = questions.reduce((acc, q, i) => acc + ((answers[i] ?? -1) === q.answer ? 1 : 0), 0);
    onFinish({ score, total: questions.length, questions, answers });
    return null;
  }

  const q = questions[step];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">{chapter.name}</div>
        <div className="flex items-center gap-3">
          {settings.timed && (
            <Badge variant={timeLeft && timeLeft < 10 ? "destructive" : "secondary"}>
              <Timer className="w-4 h-4 mr-1"/> {timeLeft}s
            </Badge>
          )}
          <Button variant="ghost" className="rounded-2xl" onClick={onExit}>Exit</Button>
        </div>
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-base">Q{step + 1}. {q.q}</CardTitle>
          <CardDescription>Select one option.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            {q.options.map((opt, idx) => {
              const selected = answers[step] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setAnswers({ ...answers, [step]: idx })}
                  className={`text-left p-3 border rounded-2xl hover:shadow-sm transition ${selected ? "border-primary" : ""}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          <div className="flex justify-between mt-4">
            <Button variant="outline" className="rounded-2xl" disabled={step===0} onClick={()=>setStep(step-1)}>Previous</Button>
            <Button className="rounded-2xl" onClick={()=>setStep(step+1)}>{step === questions.length - 1 ? "Finish" : "Next"}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Results({ result, onRetake, onReview, onClose }) {
  const percent = Math.round((result.score / result.total) * 100);
  return (
    <div className="space-y-4">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Trophy className="w-5 h-5"/> Your Score</CardTitle>
          <CardDescription>Great effort! Keep the streak going.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">{result.score} / {result.total} <span className="text-xl text-muted-foreground">({percent}%)</span></div>
          <div className="mt-4 flex gap-2">
            <Button className="rounded-2xl" onClick={onRetake}>Retake</Button>
            <Button variant="outline" className="rounded-2xl" onClick={onReview}>Review answers</Button>
            <Button variant="ghost" className="rounded-2xl" onClick={onClose}>Close</Button>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>What next?</CardTitle>
          <CardDescription>Focus on weak topics and practise 5 questions daily.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
            <li>Bookmark the chapter and revisit \"Important Questions\".</li>
            <li>Attempt a timed test tomorrow to strengthen recall.</li>
            <li>Teach a friend – explaining is the best revision.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function Review({ result, onClose }) {
  return (
    <div className="space-y-4">
      {result.questions.map((q, i) => {
        const picked = result.answers[i];
        return (
          <Card key={i} className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">Q{i + 1}. {q.q}</CardTitle>
              <CardDescription>
                {picked === q.answer ? (
                  <span className="text-emerald-600">Correct</span>
                ) : (
                  <span className="text-rose-600">Incorrect</span>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-sm mb-2">Your answer: {picked !== undefined ? q.options[picked] : <em>Not answered</em>}</div>
              <div className="text-sm">Correct answer: <span className="font-medium">{q.options[q.answer]}</span></div>
              {q.explain && <div className="text-sm text-muted-foreground mt-2">Why: {q.explain}</div>}
            </CardContent>
          </Card>
        );
      })}
      <Button variant="outline" className="rounded-2xl" onClick={onClose}>Close Review</Button>
    </div>
  );
}

function TestsPage({ preset, onStart }) {
  const [subject, setSubject] = useState(preset?.subject || "physics");
  const [chapter, setChapter] = useState(preset?.chapter || CONTENT[subject].chapters[0].id);
  const [count, setCount] = useState(5);
  const [timed, setTimed] = useState(false);
  const [duration, setDuration] = useState(60);

  useEffect(() => {
    setChapter(CONTENT[subject].chapters[0].id);
  }, [subject]);

  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Create a Quick Test</CardTitle>
          <CardDescription>Choose subject, chapter and the number of MCQs.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <div className="text-sm mb-1">Subject</div>
              <Select value={subject} onValueChange={setSubject}>
                <SelectTrigger className="rounded-2xl"><SelectValue/></SelectTrigger>
                <SelectContent>
                  {SUBJECTS.map(s => (<SelectItem key={s.key} value={s.key}>{s.name}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <div className="text-sm mb-1">Chapter</div>
              <Select value={chapter} onValueChange={setChapter}>
                <SelectTrigger className="rounded-2xl"><SelectValue/></SelectTrigger>
                <SelectContent>
                  {CONTENT[subject].chapters.map(c => (<SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <div className="text-sm mb-1">Questions</div>
              <Input type="number" min={1} max={15} value={count} onChange={(e)=>setCount(Number(e.target.value))} className="rounded-2xl" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Timed Test</span>
                <Switch checked={timed} onCheckedChange={setTimed}/>
              </div>
              {timed && (
                <Input type="number" min={10} step={10} value={duration} onChange={(e)=>setDuration(Number(e.target.value))} placeholder="Duration (s)" className="rounded-2xl"/>
              )}
            </div>
          </div>
          <Button className="mt-4 rounded-2xl" onClick={() => onStart({ subject, chapter, count, timed, duration })}>Start Test</Button>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Tips to score higher</CardTitle>
          <CardDescription>Short, actionable strategies for MCQs.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
            <li>Eliminate two wrong options first; guess between remaining if unsure.</li>
            <li>Underline units and constants in the question before solving.</li>
            <li>Skip and return – don't spend more than 60 seconds on one MCQ.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

function ProgressPage({ progress, bookmarks, onClear }) {
  const attempts = progress.attempts || [];
  const totalTests = attempts.length;
  const best = attempts.reduce((m, a) => Math.max(m, Math.round((a.score/a.total)*100)), 0);
  const avg = attempts.length ? Math.round(attempts.reduce((s,a)=>s + (a.score/a.total)*100, 0)/attempts.length) : 0;

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-3">
        <Card className="rounded-2xl"><CardHeader><CardTitle>Tests Taken</CardTitle></CardHeader><CardContent><div className="text-3xl font-bold">{totalTests}</div></CardContent></Card>
        <Card className="rounded-2xl"><CardHeader><CardTitle>Best Score</CardTitle></CardHeader><CardContent><div className="text-3xl font-bold">{best}%</div></CardContent></Card>
        <Card className="rounded-2xl"><CardHeader><CardTitle>Average</CardTitle></CardHeader><CardContent><div className="text-3xl font-bold">{avg}%</div></CardContent></Card>
      </div>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Bookmarks</CardTitle>
          <CardDescription>Chapters you've saved to revisit.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-2">
            {bookmarks.length ? bookmarks.map((b,i) => (
              <div key={i} className="p-3 border rounded-2xl text-sm flex items-center justify-between">
                <div>
                  <div className="font-medium">{b.subjectName} • {b.chapterName}</div>
                  <div className="text-muted-foreground">{b.subject} / {b.chapter}</div>
                </div>
              </div>
            )) : <div className="text-sm text-muted-foreground">No bookmarks yet.</div>}
          </div>
          <Button variant="outline" className="mt-4 rounded-2xl" onClick={onClear}>Clear Progress</Button>
        </CardContent>
      </Card>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="space-y-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>About this App</CardTitle>
          <CardDescription>Built for Class 12 science students to learn a little, daily.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">This MVP includes curated important questions per chapter and a lightweight test engine. Data is stored locally on your device. Future versions will add user login, leaderboards, weekly challenges, and a content CMS so teachers can add questions.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="secondary">React</Badge>
            <Badge variant="secondary">Tailwind</Badge>
            <Badge variant="secondary">shadcn/ui</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// --------------------------- Main App --------------------------- //
export default function App() {
  const [route, setRoute] = useLocalState("c12.route", "home");
  const [streak, setStreak] = useLocalState("c12.streak", 1);
  const [lastVisit, setLastVisit] = useLocalState("c12.lastVisit", new Date().toDateString());
  const [bookmarks, setBookmarks] = useLocalState("c12.bookmarks", []);
  const [progress, setProgress] = useLocalState("c12.progress", { attempts: [] });

  // Route params (e.g., explore?subject=physics)
  const [params, setParams] = useState({});
  useEffect(() => {
    const [base, q] = route.split("?");
    const p = {};
    if (q) q.split("&").forEach(pair => { const [k,v] = pair.split("="); p[k] = v; });
    setParams(p);
  }, [route]);

  // Streak logic
  useEffect(() => {
    const today = new Date().toDateString();
    if (lastVisit !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      setStreak((s) => (lastVisit === yesterday ? s + 1 : 1));
      setLastVisit(today);
    }
  }, []);

  // Quiz flow
  const [quizConf, setQuizConf] = useState(null); // { subject, chapter, count, timed, duration }
  const [quizState, setQuizState] = useState({ running: false, result: null, review: false });

  const startQuizFromChapter = (subject, chapter) => {
    setQuizConf({ subject, chapter, count: 5, timed: false, duration: 60 });
    setQuizState({ running: true, result: null, review: false });
    setRoute("tests");
  };

  const startQuiz = (conf) => {
    setQuizConf(conf);
    setQuizState({ running: true, result: null, review: false });
  };

  const finishQuiz = (r) => {
    setQuizState({ running: false, result: r, review: false });
    setProgress((p) => ({ attempts: [...(p.attempts||[]), { ...r, when: Date.now() }] }));
  };

  const clearProgress = () => {
    setProgress({ attempts: [] });
    setBookmarks([]);
    setStreak(1);
  };

  const bookmark = (subjectKey, chapterId) => {
    const subjectName = SUBJECTS.find(s => s.key === subjectKey)?.name || subjectKey;
    const chapterName = CONTENT[subjectKey]?.chapters.find(c => c.id === chapterId)?.name || chapterId;
    const id = subjectKey + ":" + chapterId;
    if (!bookmarks.find(b => b.id === id)) {
      setBookmarks([...bookmarks, { id, subject: subjectKey, chapter: chapterId, subjectName, chapterName }]);
    }
  };

  // Render
  const [base] = route.split("?");
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <Header current={base} onNavigate={setRoute} />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {base === "home" && <HomePage streak={streak} onNavigate={setRoute} />}

        {base === "explore" && !params.chapter && (
          <ExplorePage subjectKey={params.subject} onOpenChapter={(s, c) => setRoute(`explore?subject=${s}&chapter=${c}`)} />
        )}

        {base === "explore" && params.chapter && (
          <ChapterView
            subjectKey={params.subject}
            chapterId={params.chapter}
            onBack={() => setRoute(`explore?subject=${params.subject}`)}
            onStartQuiz={(s, c) => startQuizFromChapter(s, c)}
            onBookmark={bookmark}
          />
        )}

        {base === "tests" && !quizState.running && !quizState.result && (
          <TestsPage preset={quizConf} onStart={startQuiz} />
        )}

        {base === "tests" && quizState.running && quizConf && (
          <Quiz
            subjectKey={quizConf.subject}
            chapterId={quizConf.chapter}
            settings={quizConf}
            onExit={() => setQuizState({ running: false, result: null, review: false })}
            onFinish={finishQuiz}
          />
        )}

        {base === "tests" && quizState.result && !quizState.review && (
          <Results
            result={quizState.result}
            onRetake={() => setQuizState({ running: true, result: null, review: false })}
            onReview={() => setQuizState({ ...quizState, review: true })}
            onClose={() => setQuizState({ running: false, result: null, review: false })}
          />
        )}

        {base === "tests" && quizState.review && quizState.result && (
          <Review result={quizState.result} onClose={() => setQuizState({ ...quizState, review: false })} />
        )}

        {base === "progress" && (
          <ProgressPage progress={progress} bookmarks={bookmarks} onClear={clearProgress} />
        )}

        {base === "about" && <AboutPage />}
      </main>

      <footer className="max-w-6xl mx-auto px-4 pb-8 text-xs text-muted-foreground">
        Built for Class 12 • © {new Date().getFullYear()} • MVP – content is sample/demo
      </footer>
    </div>
  );
}
