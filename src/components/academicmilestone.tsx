import { Award, CheckCircle2, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ACADEMIC_MILESTONES } from "@/lib/milestones";

export function AcademicMilestones() {
  return (
    <section
      id="academic-milestones"
      className="mx-auto w-full max-w-5xl px-6 py-20"
    >
      <div className="mb-10 flex flex-col gap-2">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase">
          <Trophy className="h-3.5 w-3.5" />
          Academic Milestones
        </span>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Achievements & Qualifications
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Key competitive exams, merit awards, and academic recognitions.
        </p>
      </div>

      <div className="grid gap-6">
        {ACADEMIC_MILESTONES.map((item) => (
          <Card
            key={item.id}
            className="border-border/60 bg-card/60 backdrop-blur-sm transition-all duration-300 hover:border-border hover:shadow-lg"
          >
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{item.year}</Badge>
                  <Badge variant="outline">{item.category}</Badge>
                </div>
                <CardTitle className="text-xl sm:text-2xl">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {item.summary}
                </CardDescription>
              </div>

              <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold">
                <Award className="h-4 w-4" />
                {item.score}
              </div>
            </CardHeader>

            <CardContent>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
