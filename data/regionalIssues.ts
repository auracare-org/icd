import type { RegionId } from "./regions";

export type Issue = {
  code: string;
  title: string;
  description: string;
  chapter: string;
  uri?: string;
};

type IssueMap = Record<RegionId, Issue[]>;

export const REGION_FALLBACK_ISSUES: IssueMap = {
  head: [
    {
      code: "8A00.0",
      title: "Migraine without aura",
      description:
        "Recurrent pulsating headache episodes lasting 4–72 hours, often accompanied by photophobia, phonophobia, or nausea.",
      chapter: "08 – Diseases of the nervous system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1776050736",
    },
    {
      code: "8A06.0",
      title: "Tension-type headache",
      description:
        "Bilateral pressing or tightening head pain of mild to moderate intensity without significant nausea.",
      chapter: "08 – Diseases of the nervous system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1461072872",
    },
    {
      code: "CA02.0",
      title: "Acute suppurative otitis media",
      description:
        "Bacterial middle ear infection with tympanic membrane inflammation, otalgia, and possible otorrhea.",
      chapter: "02 – Diseases of the ear and mastoid process",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1796106073",
    },
  ],
  thorax: [
    {
      code: "BA40.0",
      title: "Acute bronchitis",
      description:
        "Self-limited inflammation of the tracheobronchial tree causing cough, wheeze, and chest discomfort.",
      chapter: "04 – Diseases of the respiratory system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1435257796",
    },
    {
      code: "BA80.0",
      title: "Community-acquired pneumonia",
      description:
        "Infection of the lung parenchyma acquired outside of healthcare facilities, frequently due to Streptococcus pneumoniae.",
      chapter: "04 – Diseases of the respiratory system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/217284602",
    },
    {
      code: "BD10.0",
      title: "Heart failure with reduced ejection fraction",
      description:
        "Clinical syndrome of dyspnea and fluid overload with LVEF <40% due to systolic dysfunction.",
      chapter: "11 – Diseases of the circulatory system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1417477981",
    },
  ],
  abdomen: [
    {
      code: "DB11.0",
      title: "Acute appendicitis",
      description:
        "Acute inflammation of the vermiform appendix presenting with periumbilical pain migrating to the right lower quadrant.",
      chapter: "06 – Diseases of the digestive system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1751700953",
    },
    {
      code: "DA62.0",
      title: "Calculus of gallbladder with cholecystitis",
      description:
        "Gallstone obstruction of the cystic duct causing gallbladder wall inflammation and biliary colic.",
      chapter: "06 – Diseases of the digestive system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/967232299",
    },
    {
      code: "DC22.1",
      title: "Inflammatory bowel disease, ulcerative colitis type",
      description:
        "Chronic idiopathic mucosal inflammation beginning in the rectum and extending proximally through the colon.",
      chapter: "06 – Diseases of the digestive system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/525458173",
    },
  ],
  pelvis: [
    {
      code: "GA20.0",
      title: "Endometriosis of pelvis",
      description:
        "Ectopic endometrial glands on pelvic peritoneum causing dysmenorrhea, dyspareunia, and infertility.",
      chapter: "16 – Diseases of the genitourinary system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1614872596",
    },
    {
      code: "GA30.0",
      title: "Pelvic inflammatory disease",
      description:
        "Ascending polymicrobial infection of the upper female genital tract after cervicitis or STI.",
      chapter: "16 – Diseases of the genitourinary system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1516902421",
    },
    {
      code: "GB00.0",
      title: "Benign prostatic hyperplasia with lower urinary tract symptoms",
      description:
        "Androgen-driven enlargement of the prostate leading to hesitancy, weak stream, or nocturia.",
      chapter: "16 – Diseases of the genitourinary system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1035086674",
    },
  ],
  "left-arm": [
    {
      code: "ND54.0",
      title: "Entrapment neuropathy of upper limb",
      description:
        "Compression of median, ulnar, or radial nerves causing paresthesia and weakness distal to the lesion.",
      chapter: "08 – Diseases of the nervous system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/340613171",
    },
    {
      code: "ME82.0",
      title: "Rotator cuff tear",
      description:
        "Partial or full-thickness disruption of supraspinatus/infraspinatus tendons producing painful arc and loss of abduction.",
      chapter: "15 – Diseases of the musculoskeletal system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/923178497",
    },
    {
      code: "NA61.0",
      title: "Closed fracture of radius and ulna",
      description:
        "Break of both forearm bones after FOOSH trauma, often requiring reduction and fixation.",
      chapter: "22 – Injury, poisoning or certain other consequences of external causes",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/453340818",
    },
  ],
  "right-arm": [
    {
      code: "ND54.0",
      title: "Entrapment neuropathy of upper limb",
      description:
        "Compression neuropathy causing numbness or neuropathic pain along the right arm distribution.",
      chapter: "08 – Diseases of the nervous system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/340613171",
    },
    {
      code: "ME82.0",
      title: "Rotator cuff tear",
      description:
        "Degenerative or traumatic fiber disruption of the rotator cuff tendons impacting external rotation strength.",
      chapter: "15 – Diseases of the musculoskeletal system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/923178497",
    },
    {
      code: "NA61.1",
      title: "Fracture of distal radius",
      description:
        "Colles or Smith fracture patterns around the wrist with dorsal or volar displacement.",
      chapter: "22 – Injury, poisoning or certain other consequences of external causes",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1185869014",
    },
  ],
  "left-leg": [
    {
      code: "FA80.0",
      title: "Varicose veins of lower extremity",
      description:
        "Valve incompetence of superficial veins causing dilated tortuous vessels, heaviness, and edema.",
      chapter: "11 – Diseases of the circulatory system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1075007512",
    },
    {
      code: "ND58.2",
      title: "Sciatica due to lumbar disc disorder",
      description:
        "Radicular pain radiating down the posterior thigh and calf from L5/S1 nerve-root compression.",
      chapter: "08 – Diseases of the nervous system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1474986325",
    },
    {
      code: "NA63.1",
      title: "Fracture of tibial shaft",
      description:
        "Long bone fracture often following high-energy trauma, risking compartment syndrome.",
      chapter: "22 – Injury, poisoning or certain other consequences of external causes",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1964370473",
    },
  ],
  "right-leg": [
    {
      code: "FA80.0",
      title: "Varicose veins of lower extremity",
      description:
        "Chronic venous insufficiency of the right leg leading to aching, swelling, and skin changes.",
      chapter: "11 – Diseases of the circulatory system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1075007512",
    },
    {
      code: "ND58.2",
      title: "Sciatica due to lumbar disc disorder",
      description:
        "Compression or irritation of lumbosacral nerve roots presenting with dermatomal pain down the right leg.",
      chapter: "08 – Diseases of the nervous system",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/1474986325",
    },
    {
      code: "NA63.2",
      title: "Fracture of fibula",
      description:
        "Break of the lateral leg bone, frequently associated with ankle instability after inversion injury.",
      chapter: "22 – Injury, poisoning or certain other consequences of external causes",
      uri: "https://icd.who.int/browse11/l-m/en#/http://id.who.int/icd/entity/442982176",
    },
  ],
};
