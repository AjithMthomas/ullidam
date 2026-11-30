import type { TrackId } from "./services";

/**
 * The full text of each service page (client content, 30 November 2026). The
 * wording is the client's own: check it against
 * docs/content/2026-11-30-client-content.md after any edit.
 */
export interface Concern {
  title: string;
  /** Link target on the page. */
  id?: string;
  /** Open when the page loads. */
  open?: boolean;
  /** Running text. */
  text?: readonly string[];
  /** A list. "plain words (clinical name)" shows the clinical name beside the plain words. */
  items?: readonly string[];
  /** Labelled rows. `urgent` marks a warning sign. */
  rows?: readonly { label: string; text: string; urgent?: boolean }[];
  /** Said after the list, always in full. */
  note?: string;
}

export interface ServiceDetails {
  metaTitle: string;
  /** The hero's one or two sentences. */
  lead: string;
  /** Statements that must never be hidden behind "read more". */
  statements?: { lead: string; rest: readonly string[] };
  about?: { title: string; paragraphs: readonly string[] };
  everyday?: { title: string; items: readonly { label: string; text: string }[] };
  concerns: { title: string; lead: string; items: readonly Concern[] };
  offers?: { title: string; items: readonly { title: string; text?: string }[]; note?: { lead: string; rest: string } };
  /** Signs that need help today, always visible. */
  urgent?: readonly string[];
}

/* The client's own warning signs (Women's mental health; Memory and thinking), said where nobody has to open anything. */
const POSTPARTUM =
  "Confusion, hallucinations, false beliefs or severe mood and behaviour changes after childbirth (postpartum psychosis) are a medical emergency.";
const DELIRIUM = "Sudden confusion (delirium) needs urgent medical care.";
const EMERGENCY = "For a medical emergency, call your local emergency number (112 in India) or go to the nearest hospital now.";
const CRISIS = "If you are thinking of harming yourself or ending your life, please call a crisis line or your local emergency number now.";

export const SERVICE_DETAILS: Record<TrackId, ServiceDetails> = {
  individual: {
    metaTitle: "Individual Counselling and Therapy",
    lead: "One-to-one sessions for adults, from everyday stress to ongoing mental health concerns. We work at your pace, using evidence-based and evidence-informed approaches suited to your needs.",
    everyday: {
      title: "Everyday concerns",
      items: [
        { label: "Stress and burnout", text: "work or study pressure, exhaustion, feeling overwhelmed, poor work-life balance" },
        { label: "Emotions", text: "worry, overthinking, sadness, anger, irritability, guilt, shame" },
        { label: "Self-esteem and identity", text: "self-doubt, perfectionism, body image concerns, confusion about identity" },
        { label: "Relationships", text: "family or marital conflict, breakups, loneliness, trust issues, difficulty setting boundaries" },
        { label: "Daily life", text: "procrastination, poor concentration, low motivation, sleep trouble, excessive screen use" },
        {
          label: "Life changes and challenges",
          text: "career decisions, marriage, divorce, parenthood, relocation, retirement, grief, illness, caregiving, money worries",
        },
      ],
    },
    concerns: {
      title: "Mental health concerns",
      lead: "Open any topic to read more.",
      items: [
        {
          title: "Anxiety and fears",
          items: [
            "Constant worry (generalised anxiety)",
            "sudden episodes of intense fear (panic disorder)",
            "fear of social situations (social anxiety)",
            "specific fears (phobias)",
            "fear of places where escape or help may be difficult (agoraphobia)",
            "fear of being apart from loved ones (separation anxiety)",
            "being unable to speak in certain situations (selective mutism)",
          ],
        },
        {
          title: "Mood",
          items: [
            "Depression",
            "long-lasting low mood (dysthymia)",
            "mixed anxiety and depression",
            "extreme highs and lows (bipolar disorder)",
            "ongoing milder mood swings (cyclothymia)",
          ],
        },
        {
          title: "Obsessive and repetitive concerns",
          items: [
            "Unwanted thoughts or repeated rituals (OCD)",
            "distress about perceived flaws in appearance (body dysmorphic disorder)",
            "fear of having a serious illness (health anxiety)",
            "fear of giving off an unpleasant odour (olfactory reference disorder)",
            "difficulty discarding things (hoarding)",
            "hair pulling (trichotillomania)",
            "skin picking (excoriation)",
          ],
        },
        {
          title: "Trauma and stress",
          items: [
            "Short-term reactions to trauma (acute stress)",
            "lasting trauma symptoms (PTSD and complex PTSD)",
            "difficulty coping with change (adjustment disorder)",
            "intense, long-lasting grief (prolonged grief disorder)",
          ],
        },
        {
          title: "Dissociation",
          items: [
            "Feeling detached from yourself or your surroundings (depersonalisation and derealisation)",
            "memory gaps (dissociative amnesia)",
            "identity disruption (dissociative identity disorder)",
            "trance or possession-like experiences causing distress or difficulty",
            "physical symptoms such as weakness or seizure-like episodes (functional neurological disorder)",
          ],
        },
        {
          title: "Psychosis-related concerns",
          items: [
            "Hearing or seeing things others don't (hallucinations)",
            "strongly held false beliefs (delusions)",
            "schizophrenia",
            "schizoaffective disorder",
            "delusional disorder",
            "brief psychotic episodes",
            "unusual thinking and social discomfort (schizotypal disorder)",
            "marked changes in movement or responsiveness (catatonia)",
          ],
        },
        {
          title: "Personality-related concerns",
          text: [
            "Long-standing difficulties with emotions, identity, behaviour or relationships, including borderline, narcissistic, antisocial, paranoid, schizoid, histrionic, avoidant, dependent and obsessive-compulsive personality patterns.",
          ],
        },
        {
          title: "Substance use and addictions",
          text: [
            "Problems related to alcohol, tobacco or nicotine, cannabis, opioids, cocaine and other stimulants, sleeping or anti-anxiety medicines, hallucinogens, inhalants, caffeine or other substances; gambling and gaming addiction.",
          ],
        },
        {
          title: "Impulse control",
          items: ["Explosive anger (intermittent explosive disorder)", "urges to steal (kleptomania) or set fires (pyromania)"],
        },
        {
          title: "Feeding and eating",
          items: [
            "Restricted eating with distorted concerns about weight or body shape (anorexia)",
            "binge eating followed by attempts to compensate (bulimia)",
            "repeated loss of control over eating (binge eating disorder)",
            "very limited food intake not driven by body image (avoidant-restrictive food intake disorder)",
            "eating non-food items (pica)",
            "repeatedly bringing food back up (rumination disorder)",
          ],
        },
        {
          title: "Sexual health concerns",
          rows: [
            { label: "Desire and arousal", text: "low sexual desire, difficulty becoming or staying aroused, erection difficulties (erectile dysfunction)" },
            { label: "Ejaculation", text: "early (premature), delayed or absent ejaculation" },
            { label: "Orgasm", text: "difficulty reaching orgasm, absent or less intense orgasm" },
            {
              label: "Pain and penetration",
              text: "painful sex (dyspareunia), difficulty with penetration, including involuntary muscle tightening (vaginismus)",
            },
            {
              label: "Emotional and relationship concerns",
              text: "performance anxiety, sexual guilt or shame, intimacy difficulties, differences in sexual desire",
            },
            {
              label: "Sexual behaviour",
              text: "difficulty controlling repeated sexual urges or behaviours despite harm (compulsive sexual behaviour)",
            },
          ],
        },
        {
          title: "Paraphilic disorders",
          text: [
            "These involve certain sexual interests or urges that cause significant distress or difficulty, or involve harm, risk of harm or people who cannot or do not consent. An unusual interest alone is not a disorder.",
            "They include exhibitionistic (exposing oneself), voyeuristic (secretly watching others), frotteuristic (touching or rubbing without consent), paedophilic (sexual attraction to children), sexual sadism (arousal from another's suffering), sexual masochism (arousal from one's own suffering), fetishistic (focus on objects or non-genital body parts) and transvestic (arousal from cross-dressing) disorders.",
          ],
        },
        {
          title: "Women's mental health",
          rows: [
            {
              label: "Menstrual concerns",
              text: "emotional changes before periods (PMS), including severe symptoms (premenstrual dysphoric disorder)",
            },
            {
              label: "Fertility and pregnancy",
              text: "infertility stress, pregnancy-related anxiety or depression, fear of childbirth, miscarriage, stillbirth or other pregnancy loss",
            },
            {
              label: "After childbirth (postpartum)",
              text: "short-lived mood changes (baby blues), depression, anxiety, OCD, birth-related trauma, bonding difficulties",
            },
            {
              label: "Postpartum psychosis",
              text: "confusion, hallucinations, false beliefs or severe mood and behaviour changes after childbirth. This is a medical emergency.",
              urgent: true,
            },
            {
              label: "Menopause transition",
              text: "mood changes, anxiety, sleep difficulties and emotional adjustment around perimenopause and menopause",
            },
          ],
        },
        {
          title: "Other concerns",
          rows: [
            {
              label: "Sleep",
              text: "insomnia, excessive sleepiness, narcolepsy, nightmares, sleepwalking, sleep terrors, disrupted body-clock patterns",
            },
            {
              label: "Development and learning",
              text: "ADHD, autism, intellectual disability, learning, speech, language and coordination difficulties, repetitive movements, tics and Tourette syndrome",
            },
            {
              label: "Memory and thinking",
              text: "sudden confusion (delirium, which needs urgent medical care), memory loss, mild cognitive difficulties, dementia",
              urgent: true,
            },
            {
              label: "Body-related distress",
              text: "distress about physical symptoms (somatic symptom disorder), a persistent wish to have a physical disability (body integrity dysphoria)",
            },
            {
              label: "Factitious disorder",
              text: "faking or causing illness in oneself or another person without an obvious external reward",
            },
            { label: "Safety", text: "self-harm and thoughts of suicide", urgent: true },
          ],
        },
      ],
    },
    urgent: [CRISIS, POSTPARTUM, DELIRIUM, EMERGENCY],
  },

  psychiatry: {
    metaTitle: "Psychiatric Services",
    lead: "Psychiatric services involve the assessment, diagnosis, treatment and follow-up of mental health, emotional and behavioural conditions by a psychiatrist, a medical doctor specialising in mental health.",
    about: {
      title: "How we work with you",
      paragraphs: [
        "The psychiatrist considers your physical health, psychological concerns and life circumstances before discussing a treatment plan with you. We offer unhurried consultations, clear explanations and steady follow-up.",
        "Treatment may include medication, psychotherapy or counselling, lifestyle guidance and referral for other care.",
      ],
    },
    concerns: {
      title: "What you might be facing",
      lead: "Open any topic to read more.",
      items: [
        {
          title: "Depression and low mood",
          text: ["persistent sadness, loss of interest, hopelessness, tiredness or difficulty managing daily life, including clinical depression"],
        },
        { title: "Anxiety and panic", text: ["severe or constant worry, panic attacks, intense fears, social anxiety or avoidance"] },
        {
          title: "Mood changes (including bipolar spectrum)",
          text: ["unusually high or irritable mood, much less need for sleep, risky behaviour or shifts between emotional highs and lows"],
        },
        {
          title: "Obsessive and repetitive concerns",
          text: ["unwanted thoughts, repeated checking or washing (OCD), hoarding, hair pulling or skin picking"],
        },
        { title: "Trauma and stress", text: ["flashbacks, nightmares, feeling on guard, avoidance, PTSD, complex PTSD or prolonged grief"] },
        {
          title: "Psychosis-related concerns",
          text: ["hearing or seeing things others don't, strong false beliefs, severe suspiciousness or confused thinking, including schizophrenia"],
        },
        { title: "Sleep concerns", text: ["difficulty falling or staying asleep (insomnia), excessive sleepiness, nightmares or sleepwalking"] },
        { title: "Attention and development", text: ["poor attention, hyperactivity, impulsiveness (ADHD), autism or learning difficulties"] },
        {
          title: "Substance use and addictions",
          text: ["problems with alcohol, tobacco, drugs or misuse of medicines, withdrawal symptoms, gambling or gaming addiction"],
        },
        {
          title: "Personality and emotional regulation",
          text: ["intense emotions, unstable relationships, impulsive behaviour or long-standing personality difficulties"],
        },
        { title: "Eating concerns", text: ["restrictive eating, binge eating, purging or intense concerns about weight and body shape"] },
        {
          title: "Sexual health",
          text: ["changes in sexual desire, arousal, erection, ejaculation or orgasm, including difficulties linked to mental health or medication"],
        },
        {
          title: "Women's mental health",
          text: ["severe premenstrual mood changes, mental health concerns during pregnancy or after childbirth, and emotional changes around menopause"],
        },
        { title: "Memory and behaviour", text: ["forgetfulness, confusion, behaviour changes or dementia-related concerns"] },
        {
          title: "Physical symptoms and distress",
          text: ["significant distress about bodily symptoms or persistent fear of serious illness"],
        },
      ],
    },
    offers: {
      title: "What we offer",
      items: [
        { title: "Psychiatric consultation", text: "a private space to discuss your symptoms and concerns" },
        {
          title: "Diagnostic evaluation",
          text: "a review of your symptoms, medical history, mental health and daily functioning, with further tests or referral advised where needed",
        },
        {
          title: "Medication management",
          text: "discussion of benefits and side effects, with prescriptions and regular review where needed",
        },
        { title: "Follow-up care", text: "monitoring your progress and adjusting your treatment plan" },
      ],
      note: {
        lead: "Medication isn't necessary for everyone.",
        rest: "If needed, it is prescribed and reviewed by a psychiatrist. Please don't stop or change prescribed medication without medical advice.",
      },
    },
    urgent: [CRISIS, POSTPARTUM, DELIRIUM, EMERGENCY],
  },

  couples: {
    metaTitle: "Couple and Relationship Counselling",
    lead: "We help you see the pattern between you and explore ways to reconnect or make thoughtful decisions about your relationship.",
    about: {
      title: "What it is, and who it is for",
      paragraphs: [
        "Couple and relationship counselling is a structured, collaborative process in which a trained professional helps partners understand their relationship patterns, communicate more clearly and work through concerns.",
        "It is for dating, engaged and married couples, whether you're preparing for a future together, facing strain or wanting to strengthen your bond.",
      ],
    },
    concerns: {
      title: "What you might be facing",
      lead: "Open any topic to read more.",
      items: [
        {
          title: "Communication",
          text: ["feeling unheard or misunderstood, frequent criticism, defensiveness, silence or avoiding difficult conversations"],
        },
        { title: "Recurring conflict", text: ["repeated arguments, unresolved issues, anger, blame or difficulty making up"] },
        {
          title: "Emotional connection",
          text: ["growing distance, loneliness in the relationship, feeling unappreciated or lack of quality time"],
        },
        { title: "Trust", text: ["infidelity, emotional affairs, secrecy, dishonesty, jealousy, insecurity or online boundary concerns"] },
        {
          title: "Sexual concerns",
          text: [
            "reduced closeness, differences in sexual desire, performance anxiety, painful sex, erection or ejaculation difficulties, or discomfort talking about sex",
          ],
        },
        {
          title: "Family pressures",
          text: ["joint-family living, in-law conflict, family interference, boundaries or caring for elderly parents"],
        },
        {
          title: "Premarital concerns",
          text: ["doubts about marriage, differing expectations, roles, values, future plans or family involvement"],
        },
        {
          title: "Parenthood and fertility",
          text: ["decisions about having children, infertility stress, pregnancy loss, postpartum adjustment or parenting differences"],
        },
        {
          title: "Money and responsibilities",
          text: ["disagreements about spending, saving, financial support, household work or decision-making"],
        },
        { title: "Work and lifestyle", text: ["work-life imbalance, career priorities, relocation or excessive screen use"] },
        {
          title: "Long-distance strain",
          text: ["limited time together, time-zone differences, trust concerns, loneliness or uncertainty about living together"],
        },
        {
          title: "Cultural differences",
          text: ["differences in culture, religion, language, traditions or expectations, including cross-cultural and NRI relationships"],
        },
        {
          title: "Health and stress",
          text: ["the effect of mental health concerns, substance use, addiction, illness or grief on the relationship"],
        },
        {
          id: "separation",
          open: true,
          title: "Separation and rebuilding",
          text: ["uncertainty about staying together, considering separation or divorce, or rebuilding after a breakup"],
        },
      ],
    },
    offers: {
      title: "What we offer",
      items: [
        { title: "Premarital counselling" },
        { title: "Marital counselling" },
        { title: "Relationship counselling" },
        { title: "Counselling for cross-cultural and NRI couples" },
        { title: "Communication and conflict resolution support" },
        { title: "Support for rebuilding trust and emotional connection" },
        { title: "Support with intimacy concerns" },
        { title: "Guidance on family boundaries and parenting differences" },
        { title: "Support through separation-related decisions" },
      ],
    },
  },

  lgbtqia: {
    metaTitle: "LGBTQIA+ Mental Health",
    lead: "Affirming support for lesbian, gay, bisexual, transgender, queer, questioning, intersex, asexual and other sexually and gender-diverse adults.",
    statements: {
      lead: "Being LGBTQIA+ is not a disorder.",
      rest: [
        "You can also seek support for any concern, whether or not it relates to your identity.",
        "We do not offer conversion therapy or any practice that aims to change or suppress sexual orientation, gender identity or gender expression.",
        "A person's identity is not shared without their consent, except where safety or legal duties require it.",
      ],
    },
    concerns: {
      title: "What you might be facing",
      lead: "Open any topic to read more.",
      items: [
        {
          title: "Identity and self-acceptance",
          items: [
            "exploring or questioning sexual orientation, romantic orientation, gender identity or expression",
            "self-doubt, shame or negative beliefs about oneself (internalised stigma)",
            "conflict between identity and faith, culture or personal values",
          ],
        },
        {
          title: "Coming out and disclosure",
          items: [
            "deciding whether, when and how to share your identity",
            "fear of rejection",
            "being outed without consent",
            "managing different levels of openness at home, at work and in the community",
          ],
        },
        {
          title: "Stigma and safety",
          items: [
            "stress linked to prejudice and exclusion (minority stress)",
            "bullying, harassment, discrimination or violence",
            "hiding your identity",
            "constantly watching for signs of rejection or danger",
          ],
        },
        {
          title: "Family and relationships",
          items: [
            "family conflict or rejection",
            "pressure to marry",
            "dating and intimacy",
            "partner relationships, including mixed-orientation relationships",
            "breakups",
            "diverse relationship structures",
            "loneliness and finding supportive community or chosen family",
          ],
        },
        {
          title: "Gender-related concerns",
          items: [
            "distress when gender identity and sex assigned at birth do not match (gender dysphoria)",
            "social, legal or medical transition",
            "decision-making and adjustment at any stage, including pausing or changing course",
          ],
          note: "In ICD-11, gender incongruence is classed as a sexual health condition, not a mental disorder. Not every transgender person experiences dysphoria or wants to transition.",
        },
        {
          title: "Intersex experiences",
          items: [
            "emotional effects of variations in sex characteristics",
            "body image and identity",
            "distress related to past medical procedures, secrecy or disclosure",
            "fertility and relationship concerns",
          ],
        },
        {
          title: "Asexual and aromantic experiences",
          items: [
            "exploring little or no sexual or romantic attraction",
            "pressure to have sex, date or marry",
            "negotiating intimacy and boundaries",
          ],
          note: "Asexuality and aromanticism are not disorders.",
        },
        {
          title: "Mental health and wellbeing",
          text: ["anxiety, depression, trauma, body image and eating concerns, substance use, self-harm and thoughts of suicide"],
        },
        {
          title: "Support for families and partners",
          text: ["understanding a loved one's identity, improving communication, working through worries and offering support."],
          note: "A person's identity is not shared without their consent, except where safety or legal duties require it.",
        },
      ],
    },
    urgent: [CRISIS],
  },
};
