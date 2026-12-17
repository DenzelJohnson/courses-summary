import type { PrimaryTab, Section } from "@/lib/navigation";
import { AllDeliverablesTable } from "./all-deliverables-table";
import { EmptySection } from "./empty-section";
import { GradeCalculator } from "./grade-calculator";
import { TwoDA4GradeCalculator } from "./2da4-grade-calculator";
import { TwoDA4TasksTable } from "./2da4-tasks-table";
import { ThreeBB4GradeCalculator } from "./3bb4-grade-calculator";
import { ThreeBB4TasksTable } from "./3bb4-tasks-table";
import { NotesViewer } from "./notes-viewer";
import { TasksTable } from "./tasks-table";
import { FormulaSheet } from "./formula-sheet";

type CourseContentProps = {
  course: PrimaryTab;
  section: Section;
};

export function CourseContent({ course, section }: CourseContentProps) {
  if (course === "all-deliverables") return <AllDeliverablesTable />;
  if (section === "formula-sheet") return course === "2Z03" ? <FormulaSheet /> : <EmptySection />;
  if (section === "notes") return <NotesViewer course={course} />;
  if (course === "2Z03" && section === "lectures") return <TasksTable />;
  if (course === "2DA4" && section === "lectures") return <TwoDA4TasksTable />;
  if (course === "3BB4" && section === "lectures") return <ThreeBB4TasksTable />;
  if (course === "2DA4" && section === "syllabus") return <TwoDA4GradeCalculator />;
  if (course === "3BB4" && section === "syllabus") return <ThreeBB4GradeCalculator />;
  if (course !== "2Z03" || section !== "syllabus") return <EmptySection />;

  return (
    <main className="course-content" aria-label="Course content">
      <GradeCalculator />
    </main>
  );
}
