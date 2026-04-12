"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function useChecklist(key: string, count: number) {
  const [checked, setChecked] = useState<boolean[]>(() => {
    if (typeof window === "undefined") return Array(count).fill(false);
    try {
      const stored = localStorage.getItem(key);
      if (stored) return JSON.parse(stored);
    } catch {}
    return Array(count).fill(false);
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(checked));
  }, [key, checked]);

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  };

  return { checked, toggle };
}

const doctorQuestions = [
  "Has my tumor been tested for KRAS mutations? Which one do I have?",
  "Am I healthy enough for a clinical trial?",
  "Since I had surgery one year ago, do I qualify for the RASolute 304 trial?",
  "Can you refer me to a cancer center that is running these trials?",
  "What are the side effects of these new KRAS drugs?",
  "If I join a trial, will I definitely get the new drug or could I get a placebo?",
  "Can I continue seeing you while enrolled at another center?",
  "How often would I need to travel for trial visits?",
  "Is there anything about my health that would disqualify me?",
  "What happens if the drug works \u2014 can I keep taking it after the trial ends?",
];

export default function TrialsPage() {
  const checklist = useChecklist("frank-doctor-questions", doctorQuestions.length);

  return (
    <div className="overflow-y-auto pb-24" style={{ height: "calc(100vh - 120px)" }}>
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">

        {/* Title */}
        <section id="title" data-slide="title" data-slide-number="1" data-slide-title="Title">
          <h2 className="text-2xl font-bold text-gray-900">Pancreatic Cancer Clinical Trials Guide</h2>
          <p className="text-lg text-gray-600 mt-1">For Frank J. Busacca &mdash; April 2026</p>
          <p className="text-base text-gray-700 mt-3">
            This guide covers new pills being tested for pancreatic cancer and how to sign up for clinical trials.
          </p>
        </section>

        {/* CNBC Video */}
        <section id="video" data-slide="video" data-slide-number="2" data-slide-title="CNBC Report">
          <Card className="border-2 border-blue-200 bg-blue-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-blue-800">WATCH: CNBC Report on New Pancreatic Cancer Drugs</CardTitle>
            </CardHeader>
            <CardContent>
              <a
                href="https://player.cnbc.com/p/gZWlPC/cnbc_global?playertype=synd&byGuid=7000409352"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg font-semibold text-blue-700 underline underline-offset-4 min-h-[48px]"
                data-cta
                data-cta-text="Watch CNBC Video"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm14.024-.983a1.125 1.125 0 0 1 0 1.966l-5.603 3.113A1.125 1.125 0 0 1 9 15.113V8.887c0-.857.921-1.4 1.671-.983l5.603 3.113Z" clipRule="evenodd" />
                </svg>
                Tap to Watch Video
              </a>
            </CardContent>
          </Card>
        </section>

        {/* The New Drugs */}
        <section id="drugs" data-slide="drugs" data-slide-number="3" data-slide-title="The New Drugs">
          <h2 className="text-xl font-bold text-gray-900 mb-2">THE NEW DRUGS</h2>
          <p className="text-base text-gray-700 mb-4">
            These are oral pills (taken by mouth) that block a protein called KRAS &mdash; the main driver of pancreatic cancer growth.
            They are <strong>NOT yet approved by the FDA</strong>. They are available only through clinical trials.
          </p>

          {/* Drug 1 */}
          <Card className="mb-4 border-2 border-green-200">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-lg">Daraxonrasib</CardTitle>
                <div className="flex flex-col gap-1">
                  <Badge className="bg-green-700 text-white text-xs">Breakthrough Therapy</Badge>
                  <Badge className="bg-blue-700 text-white text-xs">Orphan Drug</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 text-base">
              <p><strong>Made by:</strong> Revolution Medicines</p>
              <p><strong>What it does:</strong> Blocks multiple types of KRAS mutations at once</p>
              <p><strong>How you take it:</strong> Pill by mouth</p>
              <p><strong>Why it matters:</strong> Works on the most common pancreatic cancer mutations, not just one</p>
            </CardContent>
          </Card>

          {/* Drug 2 */}
          <Card className="mb-4 border-2 border-amber-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">INCB161734</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-base">
              <p><strong>Made by:</strong> Incyte</p>
              <p><strong>What it does:</strong> Blocks the KRAS G12D mutation specifically (the most common one in pancreatic cancer)</p>
              <p><strong>How you take it:</strong> Pill by mouth</p>
              <p><strong>Early results:</strong> Controlled disease in about 80% of patients in early testing</p>
            </CardContent>
          </Card>

          {/* Drug 3 */}
          <Card className="mb-4 border-2 border-gray-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">MRTX1133</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-base">
              <p><strong>Made by:</strong> Bristol Myers Squibb</p>
              <p><strong>What it does:</strong> Also blocks KRAS G12D</p>
              <p><strong>Stage:</strong> Earlier in testing (Phase 1/2). Data expected 2026.</p>
            </CardContent>
          </Card>
        </section>

        {/* Which Trial Fits */}
        <section id="which-trial" data-slide="which-trial" data-slide-number="4" data-slide-title="Which Trial Fits">
          <h2 className="text-xl font-bold text-gray-900 mb-2">WHICH TRIAL FITS YOUR SITUATION?</h2>
          <p className="text-base text-gray-700 mb-4">Frank &mdash; you had surgery one year ago:</p>

          {/* Scenario 1 — Most relevant */}
          <Card className="mb-4 border-3 border-green-600 bg-green-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-green-800">If your cancer has NOT come back</CardTitle>
              <Badge className="bg-green-700 text-white w-fit mt-1">Most relevant for you</Badge>
            </CardHeader>
            <CardContent className="text-base space-y-2">
              <p><strong>RASolute 304</strong> is designed for you. It tests daraxonrasib in patients who had pancreatic cancer surgery and completed chemotherapy, to help keep the cancer from coming back.</p>
              <p>Trial number: <a href="https://clinicaltrials.gov/study/NCT07252232" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline font-semibold">NCT07252232</a></p>
              <p>~500 patients being enrolled</p>
              <p className="font-bold text-green-800">Ask your doctor if you qualify</p>
            </CardContent>
          </Card>

          {/* Scenario 2 */}
          <Card className="mb-4 border-2 border-amber-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">If your cancer HAS come back (no new treatment yet)</CardTitle>
            </CardHeader>
            <CardContent className="text-base space-y-2">
              <p><strong>RASolute 303</strong> &mdash; Daraxonrasib alone or with chemo (enrolling now)</p>
              <p><strong>DAWN-303</strong> &mdash; INCB161734 with standard chemo (requires G12D mutation)</p>
            </CardContent>
          </Card>

          {/* Scenario 3 */}
          <Card className="mb-4 border-2 border-gray-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">If one treatment stopped working</CardTitle>
            </CardHeader>
            <CardContent className="text-base">
              <p><strong>RASolute 302</strong> &mdash; Daraxonrasib vs. standard chemo (~460 patients)</p>
            </CardContent>
          </Card>
        </section>

        {/* How to Apply */}
        <section id="how-to-apply" data-slide="how-to-apply" data-slide-number="5" data-slide-title="How to Apply">
          <h2 className="text-xl font-bold text-gray-900 mb-4">HOW TO APPLY</h2>

          <div className="space-y-4">
            <Card className="border-l-4 border-l-blue-600">
              <CardContent className="pt-4">
                <p className="text-lg font-bold text-blue-800 mb-1">Step 1</p>
                <p className="text-base">Ask your doctor for <strong>KRAS mutation testing</strong> on your tumor. This tells you which specific mutation you have (G12D, G12V, etc.) and which trials you qualify for.</p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-600">
              <CardContent className="pt-4">
                <p className="text-lg font-bold text-blue-800 mb-1">Step 2</p>
                <p className="text-base mb-2">Visit ClinicalTrials.gov and search for these trial numbers:</p>
                <ul className="space-y-2 text-base">
                  <li><a href="https://clinicaltrials.gov/study/NCT07252232" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline font-semibold">RASolute 304: NCT07252232</a> (most relevant for you)</li>
                  <li><a href="https://clinicaltrials.gov/search?term=daraxonrasib" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">RASolute 303: search &ldquo;daraxonrasib&rdquo;</a></li>
                  <li><a href="https://clinicaltrials.gov/study/NCT06625320" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">RASolute 302: NCT06625320</a></li>
                  <li><a href="https://clinicaltrials.gov/study/NCT06179160" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">INCB161734: NCT06179160</a></li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-600">
              <CardContent className="pt-4">
                <p className="text-lg font-bold text-blue-800 mb-1">Step 3</p>
                <p className="text-base mb-3">Call one of these cancer centers:</p>
                <div className="space-y-3">
                  {[
                    { name: "MD Anderson (Houston)", phone: "877-632-6789" },
                    { name: "Memorial Sloan Kettering (New York)", phone: "212-639-2000" },
                    { name: "Dana-Farber (Boston)", phone: "617-632-3000" },
                    { name: "Johns Hopkins (Baltimore)", phone: "410-955-8964" },
                    { name: "UCSF (San Francisco)", phone: "415-353-7070" },
                    { name: "Univ. of Colorado (Aurora, CO)", phone: "720-848-0650" },
                  ].map((center) => (
                    <a
                      key={center.phone}
                      href={`tel:${center.phone.replace(/-/g, "")}`}
                      className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-200 min-h-[56px] active:bg-blue-50"
                      data-cta
                      data-cta-text={`Call ${center.name}`}
                    >
                      <span className="text-base font-medium text-gray-900">{center.name}</span>
                      <span className="text-lg font-bold text-blue-700 whitespace-nowrap ml-2">{center.phone}</span>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-600 bg-green-50">
              <CardContent className="pt-4">
                <p className="text-lg font-bold text-green-800 mb-1">Step 4</p>
                <p className="text-base mb-2">Call PanCAN for <strong>free trial matching</strong>:</p>
                <a
                  href="tel:8772726226"
                  className="inline-flex items-center gap-3 p-4 rounded-lg bg-green-100 border-2 border-green-300 min-h-[56px] active:bg-green-200"
                  data-cta
                  data-cta-text="Call PanCAN"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-green-700">
                    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-lg font-bold text-green-800">877-272-6226</p>
                    <p className="text-sm text-green-700">Free trial matching &amp; patient services</p>
                  </div>
                </a>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Doctor Questions Checklist */}
        <section id="doctor-questions" data-slide="doctor-questions" data-slide-number="6" data-slide-title="Questions for Doctor">
          <h2 className="text-xl font-bold text-gray-900 mb-2">WHAT TO ASK YOUR DOCTOR</h2>
          <p className="text-base text-gray-600 mb-4">Check off each question as you ask it. Your checkmarks are saved.</p>

          <div className="space-y-2">
            {doctorQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => checklist.toggle(i)}
                className={`w-full text-left flex items-start gap-3 p-3 rounded-lg border-2 min-h-[56px] transition-colors ${
                  checklist.checked[i]
                    ? "bg-green-50 border-green-300"
                    : "bg-white border-gray-200 active:bg-gray-50"
                }`}
              >
                <span className={`flex-shrink-0 w-7 h-7 rounded border-2 flex items-center justify-center mt-0.5 ${
                  checklist.checked[i]
                    ? "bg-green-600 border-green-600 text-white"
                    : "border-gray-400"
                }`}>
                  {checklist.checked[i] && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                    </svg>
                  )}
                </span>
                <span className={`text-base ${checklist.checked[i] ? "text-green-800 line-through" : "text-gray-900"}`}>
                  {q}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Patient Support */}
        <section id="support" data-slide="support" data-slide-number="7" data-slide-title="Patient Support">
          <h2 className="text-xl font-bold text-gray-900 mb-2">PATIENT SUPPORT (FREE)</h2>
          <div className="space-y-3">
            <a href="tel:8772726226" className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-200 min-h-[56px]">
              <div>
                <p className="text-base font-semibold text-gray-900">PanCAN</p>
                <p className="text-sm text-gray-600">Free trial matching &amp; patient services</p>
              </div>
              <span className="text-blue-700 font-bold">877-272-6226</span>
            </a>
            <a href="https://letswinpc.org" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-200 min-h-[56px]">
              <div>
                <p className="text-base font-semibold text-gray-900">Let&apos;s Win Pancreatic Cancer</p>
                <p className="text-sm text-gray-600">Updated drug research news</p>
              </div>
              <span className="text-blue-700 font-bold">letswinpc.org</span>
            </a>
            <a href="https://facingourrisk.org" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-200 min-h-[56px]">
              <div>
                <p className="text-base font-semibold text-gray-900">Facing Our Risk</p>
                <p className="text-sm text-gray-600">Trial search tools</p>
              </div>
              <span className="text-blue-700 font-bold">facingourrisk.org</span>
            </a>
          </div>
        </section>

        {/* More Detail on KRAS */}
        <section id="about-kras" data-slide="about-kras" data-slide-number="8" data-slide-title="About These Drugs">
          <h2 className="text-xl font-bold text-gray-900 mb-2">ABOUT THESE DRUGS &mdash; MORE DETAIL</h2>
          <div className="space-y-4 text-base text-gray-800">
            <div>
              <p className="font-bold text-gray-900 mb-1">Why KRAS matters</p>
              <p>Over 90% of pancreatic cancers are driven by a mutated KRAS protein. For decades, scientists called KRAS &ldquo;undruggable.&rdquo; These new pills are the first to successfully block it.</p>
            </div>
            <div>
              <p className="font-bold text-gray-900 mb-1">How daraxonrasib works</p>
              <p>It pairs up with a helper protein (cyclophilin A) to latch onto the active KRAS protein and shut it down. It blocks the signals that tell cancer cells to grow and survive.</p>
            </div>
            <div>
              <p className="font-bold text-gray-900 mb-1">What &ldquo;Breakthrough Therapy&rdquo; means</p>
              <p>The FDA gave daraxonrasib this designation because early results suggest it may be a substantial improvement over existing treatments. The FDA is working with Revolution Medicines to speed up the review process.</p>
            </div>
            <div>
              <p className="font-bold text-gray-900 mb-1">What &ldquo;Orphan Drug&rdquo; means</p>
              <p>The FDA grants this when a drug treats a condition affecting fewer than 200,000 people in the US. It gives the company extra support and incentives to develop the drug.</p>
            </div>
          </div>
        </section>

        {/* Trial Numbers Reference Table */}
        <section id="trial-numbers" data-slide="trial-numbers" data-slide-number="9" data-slide-title="Trial Numbers">
          <h2 className="text-xl font-bold text-gray-900 mb-2">IMPORTANT TRIAL NUMBERS</h2>
          <p className="text-base text-gray-600 mb-3">Keep these handy. Search any number at clinicaltrials.gov.</p>

          <div className="overflow-x-auto -mx-4 px-4">
            <table className="w-full text-base border-collapse">
              <thead>
                <tr className="bg-blue-800 text-white">
                  <th className="p-3 text-left font-semibold">Trial</th>
                  <th className="p-3 text-left font-semibold">Number</th>
                  <th className="p-3 text-left font-semibold">What It&apos;s For</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { trial: "RASolute 304", number: "NCT07252232", url: "https://clinicaltrials.gov/study/NCT07252232", purpose: "After surgery (prevention)" },
                  { trial: "RASolute 303", number: "Search \u201cdaraxonrasib\u201d", url: "https://clinicaltrials.gov/search?term=daraxonrasib", purpose: "First treatment, cancer has spread" },
                  { trial: "RASolute 302", number: "NCT06625320", url: "https://clinicaltrials.gov/study/NCT06625320", purpose: "Second treatment, cancer has spread" },
                  { trial: "DAWN-303", number: "NCT06179160", url: "https://clinicaltrials.gov/study/NCT06179160", purpose: "First treatment, G12D mutation, with chemo" },
                ].map((row) => (
                  <tr key={row.trial} className="border-b border-gray-200 even:bg-gray-50">
                    <td className="p-3 font-semibold">{row.trial}</td>
                    <td className="p-3">
                      <a href={row.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">{row.number}</a>
                    </td>
                    <td className="p-3 text-gray-700">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Disclaimer */}
        <section id="disclaimer" data-slide="disclaimer" data-slide-number="10" data-slide-title="Disclaimer">
          <div className="p-4 bg-gray-100 rounded-lg border border-gray-300 text-sm text-gray-600">
            <p>This guide is for informational purposes only. It is not medical advice. Always discuss your treatment options with your doctor.</p>
            <p className="mt-2 font-medium">Last updated: April 12, 2026</p>
          </div>
        </section>

      </div>
    </div>
  );
}
