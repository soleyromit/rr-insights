// data/conflicts.ts — the open-conflicts registry (v19.7).
// Generalizes the COHERE_LAUNCH pattern: when two sources disagree, the
// repository records BOTH claims, who owns the resolution, and what is blocked
// — instead of silently picking a side. Resolved conflicts stay for the record.
import type { ProductId } from '../types';

export interface ConflictClaim {
  claim: string;
  source: string;
}

export interface Conflict {
  id: string;
  fact: string; // what is contested, phrased as the question
  claims: ConflictClaim[];
  /** conservative value the UI renders while unresolved, if any */
  rendered?: string;
  status: 'open' | 'resolved';
  resolution?: string; // filled when status = resolved
  owner: string;
  blocks: string; // what cannot proceed until this resolves
  productIds: ProductId[];
  insightIds: string[]; // evidence for the conflict itself
  raisedAt: string; // ISO day
}

export const CONFLICTS: Conflict[] = [
  {
    id: 'conf-cohere-date',
    fact: 'When is the Cohere launch gate — August or September 2026?',
    claims: [
      { claim: 'Aug 2026', source: 'Milestones data + whiteboard (Mar 2026)' },
      { claim: 'Sep 2026', source: 'Product plan: pilotDate, roadmap phases, v11 notes' },
    ],
    rendered: 'Aug 2026',
    status: 'open',
    owner: 'Arun',
    blocks: 'Deadline-pressure math sitewide renders the conservative Aug date; every countdown is only as honest as this fact.',
    productIds: ['exam-management', 'course-eval'],
    insightIds: ['ins-platform-002', 'ins-ce-aug20-01', 'ins-em-aug24-02'],
    raisedAt: '2026-07-29',
  },
  {
    id: 'conf-comm-rules',
    fact: 'Do survey communication rules live per-survey or in centralized settings?',
    claims: [
      { claim: 'Per-survey with cross-survey visibility; Settings only seeds new pushes', source: 'Vault decision note · Jul 27 (status: accepted)' },
      { claim: 'Centralized settings, not per-survey — "decision made this morning"', source: 'Course Eval sync summary · Jul 28 (bfaa2076)' },
    ],
    status: 'open',
    owner: 'Romit',
    blocks: 'The communication step of the survey push wizard cannot be designed against either model until reconciled.',
    productIds: ['course-eval'],
    insightIds: ['ins-ce-jul28-01', 'ins-ce-jun-05', 'ins-ce-aug27-01'],
    raisedAt: '2026-07-28',
  },
  {
    id: 'conf-offline-download',
    fact: 'Is offline exam download in scope for the January MVP?',
    claims: [
      { claim: 'Mandatory Phase 1 — "Universities will face a lot of backlash"', source: 'Aarti · May 19' },
      { claim: 'Defer — stay online for launch, assess post-launch; March LA adds offline', source: 'Team decision · May 28 + weekly call · Jul 23' },
    ],
    status: 'open',
    owner: 'Romit',
    blocks: 'MVP scope lock and the student exam-day flow: the download sub-step is designed but its phase is undecided.',
    productIds: ['exam-management'],
    insightIds: ['ins-em-may-05', 'ins-em-may-09', 'ins-em-jul-04'],
    raisedAt: '2026-05-28',
  },
  {
    id: 'conf-duplicate-mode',
    fact: 'Is duplicate evaluatee/aspect detection on the Step 2 survey screen a soft warning (overridable) or a hard block (auto-deselect)?',
    claims: [
      { claim: 'Soft warning: renders in step 2, admin can uncheck or accept the duplicate, review step re-confirms — chosen over a hard block to avoid P0 support tickets from legitimate re-evaluation', source: 'Survey workflow session · Jul 24 (10d48960)' },
      { claim: 'Hard block: system auto-deselects the duplicate course-content aspect and routes the admin back to edit the existing template instead of allowing an override', source: 'Step two design note · Aug 4 (5f6c8679)' },
    ],
    status: 'open',
    owner: 'Romit',
    blocks: 'The Step 2 duplicate-handling UI cannot be finalized until it is clear whether faculty-role duplicates and course-content-aspect duplicates get the same treatment, or the Jul 24 soft-warning decision was superseded.',
    productIds: ['course-eval'],
    insightIds: ['ins-ce-jul24-03', 'ins-ce-aug04-02', 'ins-ce-aug11-03'],
    raisedAt: '2026-08-04',
  },
  {
    id: 'conf-pharmacy-program-count',
    fact: 'How many US pharmacy programs are in the addressable set — 144, 145 or 149?',
    claims: [
      { claim: '145 pharmacy universities to map to competitor products', source: 'Strategy cascade framework · Sep 28 (dbcb6c52)' },
      { claim: 'Competitors mapped across all 149 pharmacy programs', source: 'Meeting with Ruchi, PPT analysis · Oct 1 (778e947e)' },
      { claim: 'ACPE accredits all 144 US pharmacy programs', source: 'Pharmacy accreditation session with Dr. Gilzai · Oct 5 (1dfa0f00)' },
    ],
    status: 'open',
    owner: 'Romit',
    blocks: 'Any pharmacy slide total, footprint percentage or priority table until one counted list (accredited vs. candidate/probation programs) is agreed.',
    productIds: ['faas'],
    insightIds: ['ins-process-sep28-01', 'ins-comp-oct01-01', 'ins-ce-oct05-01'],
    raisedAt: '2026-10-05',
  },
  {
    id: 'conf-skills-competency-entity',
    fact: 'Are skills and competencies one unified module, competency the base entity, or two distinct entities?',
    claims: [
      { claim: 'One unified module, not separate', source: 'Skills Checklist with Aarti · Oct 8 (095fe094); Skills Tracking in Prism · Oct 15 (2954523d)' },
      { claim: 'Competency is the base entity mapped to standards, skills and questions; skills are an extension of program requirements', source: 'Skills tracking prototype review 1 · Oct 29 (9341ec74)' },
      { claim: 'Skills and competencies are distinct entities and will not be merged', source: 'Skill tracking discussion 2 · Nov 4 (205da2dd)' },
    ],
    status: 'open',
    owner: 'Yash and Arun',
    blocks: 'Where the Skills module sits in navigation, whether it shares setup with Competency Management, and how skill-to-competency mapping is modeled.',
    productIds: ['skills-checklist'],
    insightIds: ['ins-sc-oct08-01', 'ins-sc-oct15-01', 'ins-sc-oct29-01', 'ins-sc-nov04-01'],
    raisedAt: '2026-10-29',
  },
  {
    id: 'conf-skills-bulk-import',
    fact: 'Is bulk skill import in scope for the first release of the Skills module?',
    claims: [
      { claim: 'Bulk import required; manual re-entry is the single biggest adoption barrier', source: 'Skill Checklist Follow Up with Aarti · Oct 9 (24cf2e12)' },
      { claim: 'Phase 1 is manual skill entry by admin, no import tooling in scope', source: 'Skills Tracking Prototyping · Oct 26 (afda03df)' },
      { claim: 'Bulk upload by template with AI parsing discussed but not confirmed for Q1; shown as Later in the prototype', source: 'Skills tracking UX discussion · Nov 2 (e72ea925)' },
    ],
    status: 'open',
    owner: 'Sankalp',
    blocks: 'Whether the first-release setup flow and the Q1 build plan include a bulk upload step.',
    productIds: ['skills-checklist'],
    insightIds: ['ins-sc-oct09-01', 'ins-sc-oct26-01', 'ins-sc-nov02-01'],
    raisedAt: '2026-10-26',
  },
  {
    id: 'conf-skills-multi-list',
    fact: 'Can a student have more than one skill list at the same time?',
    claims: [
      { claim: 'Backend must support multiple skill lists per program; more than one list on a student is possible and should not be prevented', source: 'Skills Tracking in Prism · Oct 15 (2954523d); Skills checklist stakeholder review · Nov 4 (205da2dd)' },
      { claim: 'At any point in time, one checklist applies per student; no overlap between checklists', source: 'Skills tracking UX discussion 3 · Nov 6 (741d1f1c)' },
      { claim: 'About 99% of the time a cohort has one checklist, but the system will not prevent two being active for a cohort', source: 'Skills checklist design review · Dec 3 (not_hi5wh9wa11qtr8)' },
    ],
    status: 'open',
    owner: 'Sankalp',
    blocks: 'Assignment rules, report tabs per list, and whether the assign step must block overlapping checklists.',
    productIds: ['skills-checklist'],
    insightIds: ['ins-sc-oct15-01', 'ins-sc-nov04-01', 'ins-sc-nov06-01', 'ins-skills-dec03-01'],
    raisedAt: '2026-11-06',
  },
  {
    id: 'conf-skills-jan1-milestone',
    fact: 'Is Jan 1, 2027 the Skills module production launch or the date designs are development-ready?',
    claims: [
      { claim: 'Production launch Jan 1, 2027', source: 'Product registry launchDate and roadmap phase (products.ts)' },
      { claim: 'Designs development-ready by Jan 1, with the measurement model and monitoring view still open', source: 'Skills checklist design review · Dec 3 (not_hi5wh9wa11qtr8)' },
    ],
    rendered: 'Jan 1, 2027',
    status: 'open',
    owner: 'Sankalp',
    blocks: 'Any Skills launch-date claim and the countdown derived from the registry date.',
    productIds: ['skills-checklist'],
    insightIds: ['ins-skills-dec03-02'],
    raisedAt: '2026-12-03',
  },
  {
    id: 'conf-em-launch-window',
    fact: 'When does Exam Management launch: January 2027 MVP, around February 2027, or Q2 2027?',
    claims: [
      { claim: 'Jan 20 2027 (MVP)', source: 'Product registry launchDate (products.ts)' },
      { claim: 'Own exam management platform coming around February 2027', source: 'Belmont discovery call · Nov 6 (d6c54f3b)' },
      { claim: 'Exam Management (Q2 2027)', source: 'Prism product vision presentation · Nov 4 (187dff02)' },
    ],
    rendered: 'Jan 20 2027 (MVP)',
    status: 'open',
    owner: 'Arun',
    blocks: 'Any launch-date or roadmap claim made to prospects (such as the DO schools being demoed) and the deadline math for Exam Management.',
    productIds: ['exam-management'],
    insightIds: ['ins-faas-nov04-01', 'ins-em-nov06-01'],
    raisedAt: '2026-11-06',
  },
  {
    id: 'conf-tam-program-count',
    fact: 'How many programs are in the addressable market: 3,755 or 3,361?',
    claims: [
      { claim: '3,755 programs in the TAM build (Romit count)', source: 'Prism TAM working group · Nov 9 (1f61e954)' },
      { claim: '3,361 programs in the TAM build (Manoj count)', source: 'Prism TAM working group · Nov 9 (1f61e954)' },
      { claim: 'Per-discipline gaps trace to counting rules, not missing data: the Logo Grid kept inactive programs, counted AuD and MS separately, used the UK Association for Nutrition instead of ACEND, and lists campuses separately (audiology 229 vs 79, athletic training 428 vs 238, nutrition ~743 vs 607, nursing ~1,700 vs ~4,200). Agreed: accredited or developing only, correct accreditor per discipline; ADN, CRNA and Midwifery still unreconciled', source: 'Review source variances for programs by discipline · Nov 17 (d1334fa6)' },
      { claim: 'Accreditation-download counts (Romit) treated as the reliable basis; gap with the Logo Grid narrowing', source: 'Prism TAM working group · Nov 19 (868cf629)' },
    ],
    status: 'open',
    owner: 'Romit',
    blocks: 'Any TAM total or board-facing market figure until a joint reconciliation call settles accreditation-status filters and campus-level double counting. Nov 17 settled the status and accreditor rules; ADN campus duplication and the Logo Grid campus-granularity follow-up remain.',
    productIds: ['faas'],
    insightIds: ['ins-process-nov13-01', 'ins-process-nov17-01', 'ins-process-nov19-01'],
    raisedAt: '2026-11-13',
  },
  {
    id: 'conf-prism-grad-student-fee',
    fact: 'Which per-student ClinEd fee applies to graduate programs in the Prism TAM: $150/$200/$230 by program length (default $230), or blended ~$175 master’s and ~$215 doctorate?',
    claims: [
      { claim: 'Undergrad $150, grad 2-year $150, grad 3-year $200, grad 4-year $230; use $230 as default until the grad-duration mix is researched', source: 'TAM revenue modeling and pricing structure with Jennifer Leung · Nov 20 (aa7db645)' },
      { claim: 'Undergrad $150, master’s blended ~$175, doctorate blended ~$215', source: 'Prism TAM working group · Nov 20 (5af80710)' },
    ],
    status: 'open',
    owner: 'Jennifer',
    blocks: 'The student-fee half of every discipline TAM and the grand total in the board deck; the $241M existing-product figure depends on which grid was applied.',
    productIds: ['faas'],
    insightIds: ['ins-process-nov20-01', 'ins-process-nov20-02'],
    raisedAt: '2026-11-20',
  },
];

export const openConflicts = () => CONFLICTS.filter((c) => c.status === 'open');
