export interface AcademicMilestone {
  id: string;
  year: string;
  title: string;
  score: string;
  summary: string;
  highlights: string[];
  category: string;
}

export const ACADEMIC_MILESTONES: AcademicMilestone[] = [
  {
    id: "ioqm-2026",
    year: "2026",
    title: "IOQM 2026 (Indian Olympiad Qualifier in Mathematics)",
    score: "32 Marks",
    summary:
      "Qualified for the Regional Mathematical Olympiad (RMO) and earned the National Merit Certificate.",
    highlights: [
      "Score: 32 Marks",
      "Award: National Merit Certificate",
      "Qualified for RMO",
    ],
    category: "Mathematics Olympiad",
  },
];
