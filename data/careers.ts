/**
 * Open positions on /careers (client content, 30 November 2026:
 * docs/content/2026-11-30-client-content.md). Edit, add or remove roles here;
 * the page lists whatever is in OPENING_GROUPS. No pay figures (Zero-Price
 * standard): terms are discussed with each applicant.
 */
export interface Opening {
  id: string;
  title: string;
  type: string;
  location: string;
  /** Only where the role asks for it. */
  experience?: string;
  summary: string;
  responsibilities: readonly string[];
  requirements: readonly string[];
}

const TERMS = { type: "Full-time / Part-time / Freelance", location: "Hybrid" } as const;

export const OPENING_GROUPS: readonly { title: string; openings: readonly Opening[] }[] = [
  {
    title: "Care team",
    openings: [
      {
        ...TERMS,
        id: "consultant-psychiatrist",
        title: "Consultant Psychiatrist",
        summary: "Provide psychiatric assessment, diagnosis, treatment and follow-up care.",
        responsibilities: [
          "Conduct psychiatric consultations and diagnostic evaluations",
          "Prescribe and review medication where appropriate, following telemedicine rules for online care",
          "Maintain clinical records, assess risk and coordinate referrals",
        ],
        requirements: [
          "MD, DNB or recognised diploma in Psychiatry",
          "Valid medical registration with the relevant qualification recognised",
          "Fluent Malayalam and English",
        ],
      },
      {
        ...TERMS,
        id: "clinical-psychologist",
        title: "Clinical Psychologist, Individual Therapy",
        experience: "2+ years",
        summary: "Provide one-to-one therapy for adults facing anxiety, low mood, burnout and life transitions, in Malayalam and English.",
        responsibilities: ["Conduct weekly therapy sessions with adult clients", "Keep clear session notes and treatment plans"],
        requirements: [
          "M.Phil in Clinical Psychology or another RCI-recognised clinical psychology qualification, with valid RCI registration",
          "At least 2 years of supervised adult therapy",
          "Fluent Malayalam and English",
        ],
      },
      {
        ...TERMS,
        id: "consultant-psychologist",
        title: "Consultant Psychologist",
        experience: "2+ years",
        summary: "Provide psychological counselling within your qualifications and training.",
        responsibilities: [
          "Conduct counselling sessions",
          "Set goals with clients and review progress",
          "Keep clear session notes and refer clients when needed",
        ],
        requirements: [
          "Postgraduate degree in Psychology",
          "At least 2 years of experience, including supervised counselling",
          "Any registration required for the role",
          "Fluent Malayalam and English",
        ],
      },
    ],
  },
  {
    title: "Practice team",
    openings: [
      {
        ...TERMS,
        id: "client-care-coordinator",
        title: "Client Care Coordinator",
        summary: "Support clients from their first enquiry through scheduling and follow-up.",
        responsibilities: [
          "Respond to enquiries and manage appointments",
          "Coordinate between clients and professionals",
          "Handle reminders, payments and feedback",
          "Escalate urgent concerns promptly using agreed procedures",
        ],
        requirements: [
          "Clear, caring communication in Malayalam and English",
          "Strong organisational and computer skills",
          "Ability to protect confidential information",
        ],
      },
      {
        ...TERMS,
        id: "digital-marketing-specialist",
        title: "Digital Marketing Specialist",
        summary: "Help people discover our services through responsible digital marketing.",
        responsibilities: [
          "Plan social media, search and email campaigns",
          "Improve website visibility through search engine optimisation (SEO)",
          "Track campaign performance and report results",
        ],
        requirements: [
          "Knowledge of digital marketing and analytics tools",
          "Strong planning and communication skills",
          "Commitment to honest marketing and client privacy",
        ],
      },
      {
        ...TERMS,
        id: "website-developer",
        title: "Website Developer",
        summary: "Build and maintain a secure, accessible and easy-to-use website.",
        responsibilities: [
          "Develop and update website features",
          "Support booking and payment systems",
          "Fix technical issues and improve speed, security and mobile use",
        ],
        requirements: [
          "Experience in web development, with examples of your work",
          "Knowledge of front-end, back-end and database systems",
          "Understanding of data security and privacy",
        ],
      },
      {
        ...TERMS,
        id: "content-creator",
        title: "Content Creator",
        summary: "Create clear and respectful mental health content for our audience.",
        responsibilities: [
          "Write website, blog and social media content",
          "Create graphics and short videos",
          "Work with qualified professionals to review mental health information before publishing",
        ],
        requirements: [
          "Strong writing skills in English and/or Malayalam",
          "Basic design and video editing skills",
          "A portfolio and sensitivity to mental health topics",
        ],
      },
    ],
  },
];
