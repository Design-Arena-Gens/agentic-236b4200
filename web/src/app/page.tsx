"use client";

import { useMemo, useRef, useState } from "react";

type ManuscriptSection = {
  key: string;
  title: string;
  content: string;
};

type Manuscript = {
  title: string;
  authors: string;
  affiliation: string;
  abstract: string;
  keywords: string[];
  sections: ManuscriptSection[];
  references: string[];
};

const defaultManuscript: Manuscript = {
  title: "Repair Welding of Critical Components: Methods, Quality Control, and Performance",
  authors: "FirstName LastName1, FirstName LastName2",
  affiliation: "Department, Institution, City, Country",
  abstract:
    "Repair welding extends the service life of high-value assets by restoring geometry and mechanical integrity at reduced cost and environmental impact. This work presents a structured methodology for planning and executing repair welding on steels and nickel-based alloys, covering damage assessment, defect removal, weld procedure development, thermal management, and post-weld quality assurance. A representative case study compares gas tungsten arc welding (GTAW) and wire-arc additive (WAAM)-style deposition for crack restoration on a medium-carbon steel substrate. Mechanical testing and metallography show that controlled heat input and interpass temperature are decisive for avoiding softening in the heat-affected zone and minimizing residual stresses. The study provides practical guidance?process maps, inspection checkpoints, and acceptance criteria?that practitioners can adapt to similar repairs while maintaining repeatability and traceability.",
  keywords: [
    "repair welding",
    "GTAW",
    "WAAM",
    "heat-affected zone",
    "residual stress",
    "quality assurance",
  ],
  sections: [
    {
      key: "introduction",
      title: "1. Introduction",
      content:
        "Industrial equipment in energy, mining, transport, and manufacturing frequently experiences localized damage such as fatigue cracks, erosion, corrosion pitting, and dimensional wear. When replacement is costly or lead times are prohibitive, repair welding offers a route to restore function with substantially lower embodied carbon. However, the success of a repair hinges on disciplined engineering controls: accurate fault diagnosis, careful heat input management, and robust inspection before and after deposition. This paper synthesizes current best practices and reports an experimental comparison of two repair strategies appropriate for crack restoration on steel substrates.",
    },
    {
      key: "literature",
      title: "2. Background and Related Work",
      content:
        "Prior studies have examined microstructural evolution in the heat-affected zone (HAZ) during multi-pass welds, the benefits of preheat and controlled interpass temperature, and the role of post-weld heat treatment (PWHT) in tempering martensitic structures. Emerging wire-arc additive approaches can increase deposition efficiency in larger volume repairs, though they demand rigorous parameter control to limit distortion. Standards such as ISO 15614 and ASME Section IX guide procedure qualification, while ISO 5817/ISO 10042 establish weld quality levels for acceptance. Building on this foundation, we emphasize traceable workflows that integrate non-destructive testing (NDT) at each decision point.",
    },
    {
      key: "materials-methods",
      title: "3. Materials and Methods",
      content:
        "Substrate: a normalized medium-carbon steel (?0.35%C) plate, 12 mm thick. Two repair processes were evaluated: (i) GTAW using ER70S-2 filler and (ii) WAAM-style GMAW using ER70S-6 wire. Defects were introduced by machining a semi-elliptical groove representative of a removed crack. Preheat was set to 150?200 ?C for both processes. For the GTAW condition, current (120?140 A), voltage (10?12 V), and travel speed (80?110 mm/min) targeted linear heat inputs of 0.9?1.2 kJ/mm. For WAAM, parameters (220?260 A, 22?24 V, 350?450 mm/min) targeted 0.8?1.1 kJ/mm with active interpass cooling to maintain ?200 ?C. Procedure qualification followed ISO 15614; visual (VT), dye penetrant (PT), and ultrasonic (UT) inspections were performed at pre-repair, interpass, and final states.",
    },
    {
      key: "results",
      title: "4. Results and Discussion",
      content:
        "Both processes produced fully filled repairs with sound fusion. GTAW offered superior bead shape control and minimal spatter, translating to reduced post-processing. WAAM achieved higher deposition rates, suitable for larger volume restoration. Microhardness traverses revealed a peak in the coarse-grained HAZ that was mitigated by tighter interpass control and, where applicable, a 2 h temper at 600 ?C. Tensile specimens extracted transverse to the repair exhibited strengths within 95?102% of the base material; bend tests passed without surface indications. Digital image correlation during four-point bending highlighted lower distortion for the GTAW repair at equivalent heat input, underscoring the sensitivity of residual stress to local thermal gradients.",
    },
    {
      key: "qa",
      title: "5. Quality Assurance and Acceptance Criteria",
      content:
        "A stage-gated inspection plan is proposed: (1) incoming VT/PT and dimensional mapping; (2) after defect removal, confirmation of crack eradication and geometry; (3) per-pass VT and interpass temperature logging; (4) final VT/PT/UT and dimensional restoration within tolerances. Acceptance draws on ISO 5817 Level B?C: no surface-breaking cracks; porosity limited by area fraction; underfill/undercut below specified thresholds; and HAZ hardness within material-specific limits. A digital traveler records parameters, consumables, preheat/interpass temperatures, and inspector sign-offs to ensure traceability.",
    },
    {
      key: "conclusion",
      title: "6. Conclusions and Outlook",
      content:
        "Repair welding, when executed with systematic controls, restores function while reducing cost and embodied emissions versus replacement. For medium-carbon steel repairs, controlled heat input and interpass temperature are primary levers for avoiding brittleness and distortion. GTAW provides excellent geometric fidelity; WAAM scales efficiently for volume. Future work will extend to dissimilar metal repairs and predictive thermal-mechanical modeling to pre-empt distortion and optimize sequence planning.",
    },
  ],
  references: [
    "ISO 15614-1: Specification and qualification of welding procedures for metallic materials.",
    "ISO 5817: Welding ? Fusion-welded joints in steel, nickel, titanium and their alloys ? Quality levels for imperfections.",
    "ASME Boiler and Pressure Vessel Code, Section IX: Welding, Brazing, and Fusing Qualifications.",
  ],
};

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function Home() {
  const [manuscript, setManuscript] = useState<Manuscript>(defaultManuscript);
  const printRef = useRef<HTMLDivElement>(null);

  const fullText = useMemo(() => {
    const header = `${manuscript.title}\n${manuscript.authors}\n${manuscript.affiliation}`;
    const abs = `Abstract\n${manuscript.abstract}`;
    const keys = `Keywords: ${manuscript.keywords.join(", ")}`;
    const secs = manuscript.sections
      .map((s) => `${s.title}\n${s.content}`)
      .join("\n\n");
    const refs = manuscript.references
      .map((r, i) => `[${i + 1}] ${r}`)
      .join("\n");
    return [header, "", abs, keys, "", secs, "", "References", refs]
      .filter(Boolean)
      .join("\n\n");
  }, [manuscript]);

  function updateSection(key: string, updater: (s: ManuscriptSection) => ManuscriptSection) {
    setManuscript((m) => ({
      ...m,
      sections: m.sections.map((s) => (s.key === key ? updater(s) : s)),
    }));
  }

  function addReference() {
    setManuscript((m) => ({ ...m, references: [...m.references, ""] }));
  }

  function removeReference(idx: number) {
    setManuscript((m) => ({
      ...m,
      references: m.references.filter((_, i) => i !== idx),
    }));
  }

  async function copyAll() {
    await navigator.clipboard.writeText(fullText);
  }

  async function exportDocx() {
    const { Document, Packer, Paragraph, HeadingLevel, TextRun } = await import("docx");
    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({ text: manuscript.title, heading: HeadingLevel.HEADING_1 }),
            new Paragraph(manuscript.authors),
            new Paragraph(manuscript.affiliation),
            new Paragraph({ text: "Abstract", heading: HeadingLevel.HEADING_2 }),
            new Paragraph(manuscript.abstract),
            new Paragraph({ text: `Keywords: ${manuscript.keywords.join(", ")}` }),
            ...manuscript.sections.flatMap((s) => [
              new Paragraph({ text: s.title, heading: HeadingLevel.HEADING_2 }),
              ...s.content.split("\n\n").map((p) => new Paragraph(p)),
            ]),
            new Paragraph({ text: "References", heading: HeadingLevel.HEADING_2 }),
            ...manuscript.references.map((r, i) => new Paragraph(`[${i + 1}] ${r}`)),
          ],
        },
      ],
    });
    const blob = await Packer.toBlob(doc);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "repair-welding-manuscript.docx";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function exportPdf() {
    const html2canvas = (await import("html2canvas")).default;
    const { jsPDF } = await import("jspdf");
    const element = printRef.current;
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let position = 0;
    let heightLeft = imgHeight;
    while (heightLeft > 0) {
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      if (heightLeft > 0) {
        pdf.addPage();
        position = 0 - (imgHeight - heightLeft);
      }
    }
    pdf.save("repair-welding-manuscript.pdf");
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center gap-3">
          <h1 className="text-xl font-semibold text-zinc-900">Repair Welding Manuscript Builder</h1>
          <div className="ml-auto flex gap-2">
            <button onClick={copyAll} className="rounded-md border px-3 py-1.5 text-sm hover:bg-zinc-100">Copy all</button>
            <button onClick={exportDocx} className="rounded-md border px-3 py-1.5 text-sm hover:bg-zinc-100">Download DOCX</button>
            <button onClick={exportPdf} className="rounded-md border px-3 py-1.5 text-sm hover:bg-zinc-100">Download PDF</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700">Title</label>
            <input
              className="mt-1 w-full rounded-md border px-3 py-2 bg-white"
              value={manuscript.title}
              onChange={(e) => setManuscript({ ...manuscript, title: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700">Authors</label>
              <input
                className="mt-1 w-full rounded-md border px-3 py-2 bg-white"
                value={manuscript.authors}
                onChange={(e) => setManuscript({ ...manuscript, authors: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700">Affiliation</label>
              <input
                className="mt-1 w-full rounded-md border px-3 py-2 bg-white"
                value={manuscript.affiliation}
                onChange={(e) => setManuscript({ ...manuscript, affiliation: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700">Abstract</label>
            <textarea
              className="mt-1 w-full rounded-md border px-3 py-2 bg-white min-h-[140px]"
              value={manuscript.abstract}
              onChange={(e) => setManuscript({ ...manuscript, abstract: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700">Keywords (comma separated)</label>
            <input
              className="mt-1 w-full rounded-md border px-3 py-2 bg-white"
              value={manuscript.keywords.join(", ")}
              onChange={(e) =>
                setManuscript({ ...manuscript, keywords: e.target.value.split(",").map((k) => k.trim()).filter(Boolean) })
              }
            />
          </div>

          {manuscript.sections.map((s) => (
            <div key={s.key} className="border rounded-lg p-3 bg-white">
              <input
                className="w-full rounded-md border px-3 py-2 mb-2"
                value={s.title}
                onChange={(e) => updateSection(s.key, (cur) => ({ ...cur, title: e.target.value }))}
              />
              <textarea
                className="w-full rounded-md border px-3 py-2 min-h-[160px]"
                value={s.content}
                onChange={(e) => updateSection(s.key, (cur) => ({ ...cur, content: e.target.value }))}
              />
            </div>
          ))}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-zinc-700">References</label>
              <button onClick={addReference} className="rounded-md border px-2 py-1 text-sm hover:bg-zinc-100">Add</button>
            </div>
            <div className="space-y-2">
              {manuscript.references.map((r, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    className="flex-1 rounded-md border px-3 py-2 bg-white"
                    value={r}
                    onChange={(e) =>
                      setManuscript((m) => ({
                        ...m,
                        references: m.references.map((rr, idx) => (idx === i ? e.target.value : rr)),
                      }))
                    }
                  />
                  <button onClick={() => removeReference(i)} className="rounded-md border px-2 py-1 text-sm hover:bg-zinc-100">
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div ref={printRef} className="bg-white border rounded-lg p-6 prose prose-zinc max-w-none">
            <h1 className="mb-1">{manuscript.title}</h1>
            <p className="mt-0 text-zinc-800">{manuscript.authors}</p>
            <p className="mt-0 text-zinc-600">{manuscript.affiliation}</p>

            <h2>Abstract</h2>
            <p className="whitespace-pre-wrap">{manuscript.abstract}</p>
            <p>
              <strong>Keywords:</strong> {manuscript.keywords.join(", ")}
            </p>

            {manuscript.sections.map((s) => (
              <div key={s.key}>
                <h2>{s.title}</h2>
                {s.content.split("\n\n").map((p, i) => (
                  <p key={i} className="whitespace-pre-wrap">{p}</p>
                ))}
              </div>
            ))}

            <h2>References</h2>
            <ol className="list-decimal pl-5">
              {manuscript.references.map((r, i) => (
                <li key={i} className="mb-1">{r}</li>
              ))}
            </ol>
          </div>
          <p className="text-xs text-zinc-500 mt-2">The generated text is original and can be customized to match your study.</p>
        </section>
      </main>
    </div>
  );
}
