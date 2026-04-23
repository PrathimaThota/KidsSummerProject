"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, BookCopy, Mail } from "lucide-react";
import { jsPDF } from "jspdf";
import gradeSubjectTopics from "../../data/grade-subject-topics.json";
import topicQuestionBankData from "../../data/topic-question-bank.json";

type Grade =
  | "Nursery"
  | "1st"
  | "2nd"
  | "3rd"
  | "4th"
  | "5th"
  | "6th"
  | "7th"
  | "8th"
  | "9th"
  | "10th";

type Subject =
  | "English"
  | "Mathematics"
  | "EVS"
  | "Science"
  | "Social Science"
  | "Computer";

type AssignmentPage = {
  topic: string;
  unsolvedProblems: string[];
};

type AssignmentSet = {
  id: string;
  title: string;
  pages: AssignmentPage[];
};

type PdfMeta = {
  studentName: string;
  rollNumber: string;
};

const grades: Grade[] = [
  "Nursery",
  "1st",
  "2nd",
  "3rd",
  "4th",
  "5th",
  "6th",
  "7th",
  "8th",
  "9th",
  "10th",
];

const onlineTopicSources = [
  "https://cbseacademic.nic.in/curriculum_2026.html",
  "https://www.studiestoday.com/syllabus/69/mathematics.html",
  "https://www.studiestoday.com/syllabus/93/mathematics.html",
  "https://www.studiestoday.com/syllabus/6/class-vi.html",
  "https://www.vedantu.com/syllabus/cbse-class-1-syllabus",
] as const;

const curriculumTopicBank: Record<Subject, Record<"foundation" | "primary" | "middleSecondary", string[]>> =
  {
    Mathematics: {
      foundation: ["Numbers 1-20", "Shapes", "Patterns", "Measurement basics", "Simple addition"],
      primary: ["Place value", "Fractions", "Decimals", "Area and perimeter", "Word problems"],
      middleSecondary: [
        "Integers and rational numbers",
        "Algebraic expressions",
        "Linear equations",
        "Surface area and volume",
        "Statistics and probability",
      ],
    },
    English: {
      foundation: ["Phonics", "Simple sentences", "Picture comprehension", "Word meanings", "Rhyming words"],
      primary: [
        "Paragraph writing",
        "Reading comprehension",
        "Synonyms and antonyms",
        "Grammar: nouns, verbs, tenses",
        "Sentence formation",
      ],
      middleSecondary: [
        "Descriptive paragraph writing",
        "Discursive comprehension",
        "Vocabulary in context",
        "Grammar: tenses, voice, modals",
        "Editing and omission",
      ],
    },
    EVS: {
      foundation: ["Myself and family", "Plants and animals", "Weather", "Food habits", "Neighborhood"],
      primary: ["Natural resources", "Transport and communication", "Community helpers", "Health and hygiene", "Water"],
      middleSecondary: ["Ecosystems", "Pollution and conservation", "Sustainable living", "Food chains", "Climate"],
    },
    Science: {
      foundation: ["Living and non-living", "Seasons", "Water", "Human body basics", "Food and health"],
      primary: ["Force and motion", "Light and shadows", "Plants and reproduction", "Matter around us", "Simple machines"],
      middleSecondary: ["Chemical reactions", "Life processes", "Electricity", "Our environment", "Metals and non-metals"],
    },
    "Social Science": {
      foundation: ["My home and school", "Neighborhood", "Festivals", "Basic maps", "Community life"],
      primary: ["Early civilizations", "Resources and livelihoods", "Indian geography", "Local governance", "Our heritage"],
      middleSecondary: ["Constitution", "Democracy and institutions", "Climate and resources", "Development", "Federalism"],
    },
    Computer: {
      foundation: ["Computer parts", "Mouse and keyboard", "Digital drawing", "Safe device use", "File handling"],
      primary: ["Word processing", "Presentations", "Spreadsheets", "Internet safety", "Typing skills"],
      middleSecondary: ["Algorithms and logic", "Coding constructs", "Data handling", "Cyber security", "AI basics"],
    },
  };

const gradeSubjectTopicMap = gradeSubjectTopics as Record<
  Grade,
  Partial<Record<Subject, string[]>>
>;

const topicQuestionBank = topicQuestionBankData as Record<string, string[]>;

function getSubjectsForGrade(grade: Grade): Subject[] {
  if (grade === "Nursery") return ["English", "Mathematics", "EVS"];
  if (["1st", "2nd", "3rd", "4th", "5th"].includes(grade)) {
    return ["English", "Mathematics", "EVS", "Computer"];
  }
  return ["English", "Mathematics", "Science", "Social Science", "Computer"];
}

function getGradeBand(grade: Grade): "foundation" | "primary" | "middleSecondary" {
  if (grade === "Nursery") return "foundation";
  if (["1st", "2nd", "3rd", "4th", "5th"].includes(grade)) return "primary";
  return "middleSecondary";
}

function getGradeNumber(grade: Grade): number {
  if (grade === "Nursery") return 0;
  return Number.parseInt(grade, 10);
}

function getUnsolvedProblems(subject: Subject, topic: string, grade: Grade): string[] {
  const gradeNumber = getGradeNumber(grade);
  const bankQuestions = topicQuestionBank[topic];
  if (bankQuestions && bankQuestions.length >= 5) {
    return bankQuestions;
  }

  if (subject === "Mathematics") {
    if (grade === "Nursery") {
      return [
        `Count and write numbers from 1 to 20 for the topic "${topic}".`,
        `Circle the bigger number in each pair: (5, 3), (9, 6), (12, 10), (7, 2), (15, 11).`,
        `Draw 5 shapes (circle, square, triangle, rectangle, oval) and name each shape.`,
        `Complete the pattern: 2, 4, 6, __, __ and 1, 3, 5, __, __.`,
        `Add using pictures: 3 apples + 2 apples, 4 stars + 1 star, 5 balls + 2 balls.`,
      ];
    }

    const base = 10 + gradeNumber * 5;
    return [
      `Solve Question 1 based only on "${topic}" for Class ${grade}: Provide full working steps.`,
      `Solve Question 2 based only on "${topic}" for Class ${grade}: Show method and final answer.`,
      `Solve Question 3 (application type) from "${topic}" for Class ${grade}.`,
      `Solve Question 4 (word problem) from "${topic}" for Class ${grade}.`,
      `Solve Question 5 (challenge) from "${topic}" for Class ${grade} and justify each step.`,
    ];
  }

  if (subject === "English") {
    if (grade === "Nursery") {
      return [
        `Write any five letters and match them with words (A-Apple, B-Ball...).`,
        `Read simple words and circle the correct picture: cat, sun, bus, cup, fan.`,
        `Match rhyming words: cat-hat, sun-fun, pen-hen, log-frog, top-hop.`,
        `Fill in missing letters: _pple, _all, _at, _oy, _en.`,
        `Write five simple sentences using I am / This is.`,
      ];
    }
    return [
      `Write a ${gradeNumber <= 5 ? "100-120" : "150-180"} word response on "${topic}".`,
      `Read an unseen passage focused on "${topic}" and answer the comprehension questions.`,
      `Write meanings and one sentence each for five words from "${topic}".`,
      `Attempt grammar questions connected to "${topic}" only.`,
      `Edit and rewrite a short paragraph on "${topic}" by correcting grammar and spelling.`,
    ];
  }

  if (subject === "EVS") {
    if (grade === "Nursery") {
      return [
        `Name five family members and draw your family tree.`,
        `Circle the living things: tree, table, dog, stone, bird, chair.`,
        `Name three things we use in rainy season and three in summer season.`,
        `Draw and color any five fruits and write their names.`,
        `Write two good habits for school and two for home.`,
      ];
    }
    return [
      `Answer five short questions from "${topic}" only.`,
      `Differentiate two concepts from "${topic}" with examples.`,
      `Draw and label one diagram/chart directly related to "${topic}".`,
      `Write one real-life activity response linked only to "${topic}".`,
      `List five key points on the importance of "${topic}" in daily life.`,
    ];
  }

  if (subject === "Science") {
    return [
      `Define "${topic}" and write two real-life examples.`,
      `Differentiate two concepts from "${topic}" with examples.`,
      `Draw and label one scientific diagram strictly from "${topic}".`,
      `Solve two application-based questions from "${topic}" only.`,
      `Write one long answer (${gradeNumber >= 9 ? "120-150" : "80-100"} words) on "${topic}".`,
    ];
  }

  if (subject === "Social Science") {
    return [
      `Answer five short questions based only on "${topic}".`,
      `Write one map/source-based response from "${topic}" only.`,
      `Differentiate two terms from "${topic}" with examples.`,
      `Write one long answer (100 words) on "${topic}".`,
      `Mention two real-life applications/events connected with "${topic}".`,
    ];
  }
  return [
    `Write five key terms and definitions from "${topic}" only.`,
    `Create one practical digital task based on "${topic}".`,
    `Write an algorithm or flowchart for a task from "${topic}".`,
    `Answer two conceptual and two application questions from "${topic}" only.`,
    `List five best practices while working on "${topic}".`,
  ];
}

function makeAssignmentSets(grade: Grade, subject: Subject): AssignmentSet[] {
  const gradeMappedTopics = gradeSubjectTopicMap[grade]?.[subject];
  const band = getGradeBand(grade);
  const fallbackPool = curriculumTopicBank[subject][band];
  const pool = gradeMappedTopics && gradeMappedTopics.length >= 5 ? gradeMappedTopics : fallbackPool;
  const gradeIndex = grades.indexOf(grade);

  return [0, 2, 4].map((offset, setIndex) => {
    const topics: string[] = [];
    for (let i = 0; i < 5; i += 1) {
      topics.push(pool[(gradeIndex + offset + i) % pool.length]);
    }

    return {
      id: `${grade}-${subject}-${setIndex}`,
      title: `Assignment Set ${String.fromCharCode(65 + setIndex)}`,
      pages: topics.map((topic) => ({
        topic,
        unsolvedProblems: getUnsolvedProblems(subject, topic, grade),
      })),
    };
  });
}

function drawBranding(doc: jsPDF, pageWidth: number, pageHeight: number): void {
  doc.setFillColor(14, 116, 144);
  doc.rect(0, 0, pageWidth, 10, "F");
  doc.setFillColor(251, 191, 36);
  doc.rect(0, 10, pageWidth, 4, "F");
  doc.setDrawColor(14, 116, 144);
  doc.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);
  doc.setTextColor(71, 85, 105);
  doc.setFontSize(9);
  doc.text("Summer Activities Portal", 14, pageHeight - 9);
}

function createPdf(grade: Grade, subject: Subject, set: AssignmentSet, meta: PdfMeta): jsPDF {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  set.pages.forEach((page, pageIndex) => {
    if (pageIndex > 0) doc.addPage();

    drawBranding(doc, pageWidth, pageHeight);
    let y = 22;

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(16);
    doc.text("Assignment Worksheet", pageWidth / 2, y, { align: "center" });
    y += 10;

    doc.setFontSize(11);
    doc.text(`Student: ${meta.studentName || "________________"}`, 14, y);
    doc.text(`Roll No: ${meta.rollNumber || "________"}`, pageWidth - 70, y);
    y += 7;
    doc.text(`Grade: ${grade}`, 14, y);
    doc.text(`Subject: ${subject}`, pageWidth - 70, y);
    y += 7;
    doc.text(`Set: ${set.title}`, 14, y);
    y += 7;
    doc.text(`Page ${pageIndex + 1}: Topic - ${page.topic}`, 14, y);
    y += 10;

    page.unsolvedProblems.forEach((problem, idx) => {
      const wrapped = doc.splitTextToSize(`${idx + 1}. ${problem}`, 180);
      doc.text(wrapped, 14, y);
      y += wrapped.length * 6 + 3;
    });
  });

  return doc;
}

async function pdfToBase64(doc: jsPDF): Promise<string> {
  const buffer = await doc.output("blob").arrayBuffer();
  let binary = "";
  new Uint8Array(buffer).forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

export default function SummerAssignmentsInteractivePage() {
  const [selectedGrade, setSelectedGrade] = useState<Grade | "">("");
  const [selectedSubject, setSelectedSubject] = useState<Subject | "">("");
  const [studentName, setStudentName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [sendStatus, setSendStatus] = useState("");
  const [sendingSetId, setSendingSetId] = useState("");

  const availableSubjects = useMemo(
    () => (selectedGrade ? getSubjectsForGrade(selectedGrade) : []),
    [selectedGrade],
  );
  const assignmentSets = useMemo(
    () =>
      selectedGrade && selectedSubject
        ? makeAssignmentSets(selectedGrade, selectedSubject)
        : [],
    [selectedGrade, selectedSubject],
  );

  const buildFilename = (setTitle: string) =>
    `${selectedGrade}-${selectedSubject}-${setTitle.replace(/\s+/g, "-")}.pdf`;

  const sendEmailWithAttachments = async (
    attachments: Array<{ filename: string; pdfBase64: string }>,
    label: string,
  ) => {
    if (!selectedGrade || !selectedSubject || !studentEmail.trim()) {
      setSendStatus("Please select grade/subject and enter student email.");
      return;
    }
    const response = await fetch("/api/send-assignment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        toEmail: studentEmail.trim(),
        studentName: studentName.trim(),
        rollNumber: rollNumber.trim(),
        grade: selectedGrade,
        subject: selectedSubject,
        batchTitle: label,
        attachments,
      }),
    });
    const data: { error?: string } = await response.json();
    if (!response.ok) throw new Error(data.error ?? "Unable to send email.");
  };

  const sendPdfToStudent = async (set: AssignmentSet) => {
    if (!selectedGrade || !selectedSubject) return;
    setSendingSetId(set.id);
    setSendStatus("");
    try {
      const doc = createPdf(selectedGrade, selectedSubject, set, { studentName, rollNumber });
      const pdfBase64 = await pdfToBase64(doc);
      await sendEmailWithAttachments(
        [{ filename: buildFilename(set.title), pdfBase64 }],
        set.title,
      );
      setSendStatus(`Sent ${set.title} to ${studentEmail.trim()} successfully.`);
    } catch (error) {
      setSendStatus(error instanceof Error ? error.message : "Email sending failed.");
    } finally {
      setSendingSetId("");
    }
  };

  const sendAllSets = async () => {
    if (!selectedGrade || !selectedSubject || assignmentSets.length === 0) return;
    setSendingSetId("all");
    setSendStatus("");
    try {
      const attachments: Array<{ filename: string; pdfBase64: string }> = [];
      for (const set of assignmentSets) {
        const doc = createPdf(selectedGrade, selectedSubject, set, { studentName, rollNumber });
        attachments.push({
          filename: buildFilename(set.title),
          pdfBase64: await pdfToBase64(doc),
        });
      }
      await sendEmailWithAttachments(attachments, "All Assignment Sets");
      setSendStatus(`Sent all sets to ${studentEmail.trim()} successfully.`);
    } catch (error) {
      setSendStatus(error instanceof Error ? error.message : "Email sending failed.");
    } finally {
      setSendingSetId("");
    }
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 rounded-lg bg-white/90 px-4 py-2 text-sm font-medium text-sky-700 shadow transition hover:bg-white hover:text-sky-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>

      <header className="mb-8 rounded-2xl border border-amber-200/70 bg-gradient-to-r from-amber-200/70 to-yellow-200/60 p-6">
        <div className="mb-2 inline-flex rounded-xl bg-white/70 p-3 text-amber-700">
          <BookCopy className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Summer Assignments</h1>
        <p className="mt-2 text-slate-700">
          Each set is converted to PDF and sent directly by email.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 rounded-2xl border border-amber-200/70 bg-white/80 p-5 sm:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Select Grade
          <select
            value={selectedGrade}
            onChange={(event) => {
              setSelectedGrade(event.target.value as Grade | "");
              setSelectedSubject("");
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="">Choose grade</option>
            {grades.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Select Subject
          <select
            value={selectedSubject}
            onChange={(event) => setSelectedSubject(event.target.value as Subject | "")}
            disabled={!selectedGrade}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400 disabled:cursor-not-allowed disabled:bg-slate-100"
          >
            <option value="">Choose subject</option>
            {availableSubjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Student Email
          <input
            type="email"
            value={studentEmail}
            onChange={(event) => setStudentEmail(event.target.value)}
            placeholder="student@example.com"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Student Name
          <input
            type="text"
            value={studentName}
            onChange={(event) => setStudentName(event.target.value)}
            placeholder="Student full name"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Roll Number
          <input
            type="text"
            value={rollNumber}
            onChange={(event) => setRollNumber(event.target.value)}
            placeholder="e.g. 23"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </label>
      </section>

      {assignmentSets.length > 0 ? (
        <section className="mt-8 space-y-4" aria-label="Generated assignment sets">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => void sendAllSets()}
              disabled={sendingSetId === "all"}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {sendingSetId === "all" ? "Sending All..." : "Send All Sets"}
            </button>
          </div>

          {assignmentSets.map((set) => (
            <article
              key={set.id}
              className="rounded-xl border border-amber-200/70 bg-white/85 p-5 shadow-sm"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">{set.title}</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Pages: {set.pages.map((p) => p.topic).join(", ")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void sendPdfToStudent(set)}
                  disabled={sendingSetId === set.id}
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {sendingSetId === set.id ? "Sending..." : "Send Email"}
                </button>
              </div>

              <div className="mt-3 space-y-2 text-sm text-slate-700">
                {set.pages.map((page, pageIndex) => (
                  <div key={`${set.id}-${page.topic}`} className="rounded-md bg-amber-50/70 p-3">
                    <p className="font-medium">
                      Page {pageIndex + 1}: {page.topic}
                    </p>
                    <ul className="mt-1 list-disc pl-5">
                      {page.unsolvedProblems.map((problem) => (
                        <li key={`${set.id}-${page.topic}-${problem}`}>{problem}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-amber-300 bg-white/70 p-4 text-sm text-slate-600">
          Choose a grade and subject to view assignment sets.
        </p>
      )}

      {sendStatus ? (
        <p className="mt-4 rounded-lg border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-700">
          {sendStatus}
        </p>
      ) : null}

      <p className="mt-3 text-xs text-slate-600">
        Email sending requires SMTP variables in <code>.env.local</code> (
        <code>SMTP_HOST</code>, <code>SMTP_PORT</code>, <code>SMTP_USER</code>,{" "}
        <code>SMTP_PASS</code>, <code>SMTP_FROM</code>).
      </p>

      <section className="mt-8 rounded-xl border border-sky-200/70 bg-sky-50/70 p-4 text-xs text-slate-700">
        <p className="font-semibold">Curriculum topic references (online)</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {onlineTopicSources.map((source) => (
            <li key={source}>
              <a
                href={source}
                target="_blank"
                rel="noreferrer"
                className="text-sky-700 underline hover:text-sky-900"
              >
                {source}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
