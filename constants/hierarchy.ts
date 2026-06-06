import type { Department, Hospital, HospitalHierarchy, Unit, UnitClinicalMode } from "@/types";

type DepartmentSeed = {
  id: Department["id"];
  code: string;
  name: string;
  description: string;
  units: Array<{
    id: Unit["id"];
    code: string;
    name: string;
    description: string;
    mode: UnitClinicalMode;
  }>;
};

type DepartmentSeedInput = Omit<DepartmentSeed, "units"> & {
  units: Array<readonly [Unit["id"], string, string, string, UnitClinicalMode]>;
};

const anetDepartmentSeedInput: DepartmentSeedInput[] = [
  {
    id: "30000000-0000-4000-8000-000000000001",
    code: "ADM",
    name: "Administration",
    description: "Hospital administration, governance, and executive coordination.",
    units: [
      ["30000001-0000-4000-8000-000000000001", "ADM-EXE", "Executive Office", "Executive command and institutional governance.", "administrative"],
      ["30000001-0000-4000-8000-000000000002", "ADM-OPS", "Operations Office", "Daily hospital operations coordination.", "administrative"],
      ["30000001-0000-4000-8000-000000000003", "ADM-QLT", "Quality Assurance", "Quality management and service improvement.", "oversight"],
      ["30000001-0000-4000-8000-000000000004", "ADM-LEG", "Legal & Compliance", "Legal, regulatory, and compliance operations.", "oversight"],
      ["30000001-0000-4000-8000-000000000005", "ADM-PRO", "Procurement", "Enterprise procurement and supplier coordination.", "support"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000002",
    code: "EMT",
    name: "Emergency & Trauma",
    description: "Emergency care, triage, trauma, and resuscitation services.",
    units: [
      ["30000002-0000-4000-8000-000000000001", "EMT-TRI", "Triage", "Emergency triage and acuity sorting.", "clinical"],
      ["30000002-0000-4000-8000-000000000002", "EMT-RES", "Resuscitation", "Critical resuscitation bays and stabilization.", "clinical"],
      ["30000002-0000-4000-8000-000000000003", "EMT-OBS", "Emergency Observation", "Short-stay emergency observation.", "clinical"],
      ["30000002-0000-4000-8000-000000000004", "EMT-TRA", "Trauma Unit", "Trauma assessment and acute interventions.", "clinical"],
      ["30000002-0000-4000-8000-000000000005", "EMT-AMB", "Ambulance Coordination", "Emergency transport and dispatch coordination.", "support"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000003",
    code: "OPD",
    name: "Outpatient Services",
    description: "General and specialized outpatient clinical services.",
    units: [
      ["30000003-0000-4000-8000-000000000001", "OPD-GEN", "General Outpatient", "General ambulatory consultations.", "clinical"],
      ["30000003-0000-4000-8000-000000000002", "OPD-SPE", "Specialist Clinics", "Specialized outpatient consultation rooms.", "clinical"],
      ["30000003-0000-4000-8000-000000000003", "OPD-FUP", "Follow-up Clinics", "Continuity review and follow-up services.", "clinical"],
      ["30000003-0000-4000-8000-000000000004", "OPD-CHR", "Chronic Care Clinic", "Longitudinal chronic disease management.", "clinical"],
      ["30000003-0000-4000-8000-000000000005", "OPD-VIT", "Vitals & Screening", "Pre-consultation screening and vital signs.", "support"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000004",
    code: "MED",
    name: "Internal Medicine",
    description: "Adult medical diagnosis, inpatient care, and specialty medicine.",
    units: [
      ["30000004-0000-4000-8000-000000000001", "MED-GEN", "General Medicine", "Adult general medicine wards and clinics.", "clinical"],
      ["30000004-0000-4000-8000-000000000002", "MED-CAR", "Cardiology", "Cardiovascular care services.", "clinical"],
      ["30000004-0000-4000-8000-000000000003", "MED-REN", "Renal Medicine", "Nephrology and renal care services.", "clinical"],
      ["30000004-0000-4000-8000-000000000004", "MED-END", "Endocrinology", "Diabetes and endocrine medicine services.", "clinical"],
      ["30000004-0000-4000-8000-000000000005", "MED-INF", "Infectious Diseases", "Infectious disease care and consultation.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000005",
    code: "SUR",
    name: "Surgery",
    description: "General and specialized surgical services.",
    units: [
      ["30000005-0000-4000-8000-000000000001", "SUR-GEN", "General Surgery", "General surgical care.", "clinical"],
      ["30000005-0000-4000-8000-000000000002", "SUR-ORT", "Orthopaedics", "Bone, joint, and trauma surgery.", "clinical"],
      ["30000005-0000-4000-8000-000000000003", "SUR-URO", "Urology", "Urological surgical care.", "clinical"],
      ["30000005-0000-4000-8000-000000000004", "SUR-NEU", "Neurosurgery", "Neurosurgical care and coordination.", "clinical"],
      ["30000005-0000-4000-8000-000000000005", "SUR-PRS", "Plastic & Reconstructive Surgery", "Reconstructive surgical services.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000006",
    code: "OBG",
    name: "Obstetrics & Gynaecology",
    description: "Maternal health, delivery, reproductive, and gynaecological services.",
    units: [
      ["30000006-0000-4000-8000-000000000001", "OBG-ANC", "Antenatal Care", "Pregnancy monitoring and antenatal services.", "clinical"],
      ["30000006-0000-4000-8000-000000000002", "OBG-LDW", "Labour & Delivery", "Labour ward and delivery services.", "clinical"],
      ["30000006-0000-4000-8000-000000000003", "OBG-PNC", "Postnatal Care", "Post-delivery maternal care.", "clinical"],
      ["30000006-0000-4000-8000-000000000004", "OBG-GYN", "Gynaecology", "Gynaecological care and procedures.", "clinical"],
      ["30000006-0000-4000-8000-000000000005", "OBG-FPC", "Family Planning", "Reproductive health and family planning.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000007",
    code: "PED",
    name: "Paediatrics & Child Health",
    description: "Child health services from neonates through adolescence.",
    units: [
      ["30000007-0000-4000-8000-000000000001", "PED-GEN", "General Paediatrics", "General child health services.", "clinical"],
      ["30000007-0000-4000-8000-000000000002", "PED-NIC", "Neonatal Care", "Neonatal observation and intensive care.", "clinical"],
      ["30000007-0000-4000-8000-000000000003", "PED-IMM", "Immunization", "Vaccination and child preventive services.", "clinical"],
      ["30000007-0000-4000-8000-000000000004", "PED-NUT", "Child Nutrition", "Paediatric nutrition monitoring and treatment.", "clinical"],
      ["30000007-0000-4000-8000-000000000005", "PED-EMR", "Paediatric Emergency", "Emergency paediatric care.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000008",
    code: "NUR",
    name: "Nursing Services",
    description: "Nursing leadership, ward operations, and care coordination.",
    units: [
      ["30000008-0000-4000-8000-000000000001", "NUR-ADM", "Nursing Administration", "Nursing governance and staffing.", "administrative"],
      ["30000008-0000-4000-8000-000000000002", "NUR-WRD", "Ward Nursing", "Inpatient ward nursing coordination.", "clinical"],
      ["30000008-0000-4000-8000-000000000003", "NUR-IPC", "Infection Prevention", "Infection prevention and control nursing.", "oversight"],
      ["30000008-0000-4000-8000-000000000004", "NUR-EDU", "Nursing Education", "Nursing skills development and training.", "support"],
      ["30000008-0000-4000-8000-000000000005", "NUR-HOM", "Home-Based Care", "Community and home-based nursing services.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000009",
    code: "ICU",
    name: "Intensive Care & Critical Care",
    description: "High-dependency and intensive care services.",
    units: [
      ["30000009-0000-4000-8000-000000000001", "ICU-ADU", "Adult ICU", "Adult intensive care services.", "clinical"],
      ["30000009-0000-4000-8000-000000000002", "ICU-HDU", "High Dependency Unit", "Step-up and step-down critical care.", "clinical"],
      ["30000009-0000-4000-8000-000000000003", "ICU-PIC", "Paediatric ICU", "Paediatric intensive care services.", "clinical"],
      ["30000009-0000-4000-8000-000000000004", "ICU-ISO", "Critical Isolation", "Isolation spaces for critical patients.", "clinical"],
      ["30000009-0000-4000-8000-000000000005", "ICU-OUT", "Critical Outreach", "Critical care response and outreach.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000010",
    code: "ANT",
    name: "Anaesthesia & Theatre",
    description: "Anaesthesia, operating theatre, and perioperative services.",
    units: [
      ["30000010-0000-4000-8000-000000000001", "ANT-THR", "Operating Theatre", "Operating room coordination.", "clinical"],
      ["30000010-0000-4000-8000-000000000002", "ANT-PAC", "Post-Anaesthesia Care", "Recovery and post-anaesthesia monitoring.", "clinical"],
      ["30000010-0000-4000-8000-000000000003", "ANT-PAI", "Pain Management", "Acute and procedural pain services.", "clinical"],
      ["30000010-0000-4000-8000-000000000004", "ANT-CSS", "Sterile Services", "Central sterile services support.", "support"],
      ["30000010-0000-4000-8000-000000000005", "ANT-SCH", "Theatre Scheduling", "Theatre utilization and scheduling.", "administrative"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000011",
    code: "LAB",
    name: "Laboratory Medicine",
    description: "Diagnostic laboratory services and specimen management.",
    units: [
      ["30000011-0000-4000-8000-000000000001", "LAB-HEM", "Haematology", "Blood counts and haematological diagnostics.", "diagnostic"],
      ["30000011-0000-4000-8000-000000000002", "LAB-CHE", "Clinical Chemistry", "Biochemistry and chemical pathology.", "diagnostic"],
      ["30000011-0000-4000-8000-000000000003", "LAB-MIC", "Microbiology", "Microbiology and culture services.", "diagnostic"],
      ["30000011-0000-4000-8000-000000000004", "LAB-PAT", "Pathology", "Histology and pathology services.", "diagnostic"],
      ["30000011-0000-4000-8000-000000000005", "LAB-BBK", "Blood Bank", "Blood storage and transfusion support.", "diagnostic"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000012",
    code: "RAD",
    name: "Radiology & Imaging",
    description: "Medical imaging and diagnostic radiology services.",
    units: [
      ["30000012-0000-4000-8000-000000000001", "RAD-XRY", "X-Ray", "Plain radiography services.", "diagnostic"],
      ["30000012-0000-4000-8000-000000000002", "RAD-ULT", "Ultrasound", "Ultrasound imaging services.", "diagnostic"],
      ["30000012-0000-4000-8000-000000000003", "RAD-CT", "CT Scan", "Computed tomography services.", "diagnostic"],
      ["30000012-0000-4000-8000-000000000004", "RAD-MRI", "MRI", "Magnetic resonance imaging services.", "diagnostic"],
      ["30000012-0000-4000-8000-000000000005", "RAD-PAC", "Imaging Records", "PACS and imaging records coordination.", "support"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000013",
    code: "PHA",
    name: "Pharmacy",
    description: "Medicines management, dispensing, stores, and clinical pharmacy.",
    units: [
      ["30000013-0000-4000-8000-000000000001", "PHA-OPD", "Outpatient Pharmacy", "Ambulatory medicine dispensing.", "clinical"],
      ["30000013-0000-4000-8000-000000000002", "PHA-INP", "Inpatient Pharmacy", "Ward medicine dispensing and supply.", "clinical"],
      ["30000013-0000-4000-8000-000000000003", "PHA-STR", "Medicine Stores", "Medicine stock management.", "support"],
      ["30000013-0000-4000-8000-000000000004", "PHA-CLN", "Clinical Pharmacy", "Medication review and clinical pharmacy services.", "clinical"],
      ["30000013-0000-4000-8000-000000000005", "PHA-PVG", "Pharmacovigilance", "Medicine safety monitoring.", "oversight"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000014",
    code: "PUB",
    name: "Public Health & Epidemiology",
    description: "Population health surveillance, outbreak response, and prevention.",
    units: [
      ["30000014-0000-4000-8000-000000000001", "PUB-SUR", "Disease Surveillance", "Notifiable disease and event surveillance.", "oversight"],
      ["30000014-0000-4000-8000-000000000002", "PUB-OUT", "Outbreak Response", "Outbreak investigation and response.", "oversight"],
      ["30000014-0000-4000-8000-000000000003", "PUB-IMM", "Public Immunization", "Population vaccination programs.", "clinical"],
      ["30000014-0000-4000-8000-000000000004", "PUB-ENV", "Environmental Health", "Environmental and sanitation health services.", "oversight"],
      ["30000014-0000-4000-8000-000000000005", "PUB-REP", "Public Health Reporting", "Population health reporting and dashboards.", "administrative"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000015",
    code: "MEN",
    name: "Mental Health & Psychiatry",
    description: "Mental health assessment, inpatient, outpatient, and psychosocial care.",
    units: [
      ["30000015-0000-4000-8000-000000000001", "MEN-OPD", "Psychiatry Outpatient", "Outpatient psychiatric consultations.", "clinical"],
      ["30000015-0000-4000-8000-000000000002", "MEN-WRD", "Mental Health Ward", "Inpatient mental health care.", "clinical"],
      ["30000015-0000-4000-8000-000000000003", "MEN-CRI", "Crisis Intervention", "Mental health crisis response.", "clinical"],
      ["30000015-0000-4000-8000-000000000004", "MEN-SUB", "Substance Use Services", "Substance use assessment and treatment.", "clinical"],
      ["30000015-0000-4000-8000-000000000005", "MEN-PSY", "Psychology & Counselling", "Psychological therapy and counselling.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000016",
    code: "DEN",
    name: "Dental & Oral Health",
    description: "Dental, oral surgery, and preventive oral health services.",
    units: [
      ["30000016-0000-4000-8000-000000000001", "DEN-GEN", "General Dentistry", "General dental care.", "clinical"],
      ["30000016-0000-4000-8000-000000000002", "DEN-ORS", "Oral Surgery", "Oral and maxillofacial surgical care.", "clinical"],
      ["30000016-0000-4000-8000-000000000003", "DEN-PED", "Paediatric Dentistry", "Child oral health services.", "clinical"],
      ["30000016-0000-4000-8000-000000000004", "DEN-PRO", "Prosthodontics", "Dental prosthetics and restoration.", "clinical"],
      ["30000016-0000-4000-8000-000000000005", "DEN-PRE", "Preventive Oral Health", "Preventive dental health programs.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000017",
    code: "RHB",
    name: "Rehabilitation & Physiotherapy",
    description: "Functional recovery, therapy, and rehabilitation services.",
    units: [
      ["30000017-0000-4000-8000-000000000001", "RHB-PHY", "Physiotherapy", "Physical rehabilitation and mobility therapy.", "clinical"],
      ["30000017-0000-4000-8000-000000000002", "RHB-OCC", "Occupational Therapy", "Activities of daily living and function therapy.", "clinical"],
      ["30000017-0000-4000-8000-000000000003", "RHB-SLT", "Speech & Language Therapy", "Speech, swallow, and language therapy.", "clinical"],
      ["30000017-0000-4000-8000-000000000004", "RHB-PRO", "Prosthetics & Orthotics", "Assistive devices and orthotics services.", "clinical"],
      ["30000017-0000-4000-8000-000000000005", "RHB-CBR", "Community Rehabilitation", "Community-based rehabilitation follow-up.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000018",
    code: "NUT",
    name: "Nutrition & Dietetics",
    description: "Clinical nutrition, dietetics, and therapeutic feeding.",
    units: [
      ["30000018-0000-4000-8000-000000000001", "NUT-CLN", "Clinical Nutrition", "Nutrition assessment and clinical care.", "clinical"],
      ["30000018-0000-4000-8000-000000000002", "NUT-THF", "Therapeutic Feeding", "Therapeutic and supplementary feeding.", "clinical"],
      ["30000018-0000-4000-8000-000000000003", "NUT-DIE", "Dietetics", "Diet planning and dietary counselling.", "clinical"],
      ["30000018-0000-4000-8000-000000000004", "NUT-MAT", "Maternal Nutrition", "Maternal nutrition programs.", "clinical"],
      ["30000018-0000-4000-8000-000000000005", "NUT-COM", "Community Nutrition", "Community nutrition services and outreach.", "clinical"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000019",
    code: "MRH",
    name: "Medical Records & Health Information",
    description: "Health records, information governance, coding, and reporting.",
    units: [
      ["30000019-0000-4000-8000-000000000001", "MRH-REG", "Registration", "Patient and encounter registration infrastructure.", "administrative"],
      ["30000019-0000-4000-8000-000000000002", "MRH-REC", "Records Management", "Medical records custody and lifecycle.", "administrative"],
      ["30000019-0000-4000-8000-000000000003", "MRH-COD", "Clinical Coding", "Diagnosis and procedure coding.", "administrative"],
      ["30000019-0000-4000-8000-000000000004", "MRH-HIS", "Health Information Systems", "Health information operations.", "support"],
      ["30000019-0000-4000-8000-000000000005", "MRH-REP", "Reporting", "Facility and statutory health reporting.", "administrative"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000020",
    code: "BME",
    name: "Biomedical Engineering",
    description: "Medical equipment, devices, maintenance, and safety.",
    units: [
      ["30000020-0000-4000-8000-000000000001", "BME-MNT", "Equipment Maintenance", "Medical equipment maintenance.", "support"],
      ["30000020-0000-4000-8000-000000000002", "BME-CAL", "Calibration", "Device calibration and testing.", "support"],
      ["30000020-0000-4000-8000-000000000003", "BME-INV", "Asset Inventory", "Biomedical asset lifecycle tracking.", "support"],
      ["30000020-0000-4000-8000-000000000004", "BME-SAF", "Device Safety", "Equipment safety and incident coordination.", "oversight"],
      ["30000020-0000-4000-8000-000000000005", "BME-TEC", "Technical Support", "Biomedical technical support services.", "support"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000021",
    code: "DGH",
    name: "IT & Digital Health",
    description: "Enterprise IT, cybersecurity, interoperability, and digital health operations.",
    units: [
      ["30000021-0000-4000-8000-000000000001", "DGH-SUP", "Service Desk", "Digital health support desk.", "support"],
      ["30000021-0000-4000-8000-000000000002", "DGH-INF", "Infrastructure", "Networks, devices, and hosting operations.", "support"],
      ["30000021-0000-4000-8000-000000000003", "DGH-CYB", "Cybersecurity", "Security operations and access assurance.", "oversight"],
      ["30000021-0000-4000-8000-000000000004", "DGH-INT", "Interoperability", "Standards, integrations, and data exchange.", "support"],
      ["30000021-0000-4000-8000-000000000005", "DGH-APP", "Applications", "Application lifecycle and platform operations.", "support"],
    ],
  },
  {
    id: "30000000-0000-4000-8000-000000000022",
    code: "MOR",
    name: "Mortuary & Forensic Services",
    description: "Mortuary operations, forensic coordination, and bereavement services.",
    units: [
      ["30000022-0000-4000-8000-000000000001", "MOR-ADM", "Mortuary Admission", "Mortuary admission and release coordination.", "administrative"],
      ["30000022-0000-4000-8000-000000000002", "MOR-STO", "Body Storage", "Mortuary storage operations.", "support"],
      ["30000022-0000-4000-8000-000000000003", "MOR-AUT", "Postmortem Services", "Postmortem and forensic examination support.", "clinical"],
      ["30000022-0000-4000-8000-000000000004", "MOR-FOR", "Forensic Coordination", "Forensic documentation and external coordination.", "oversight"],
      ["30000022-0000-4000-8000-000000000005", "MOR-BER", "Bereavement Support", "Family liaison and bereavement support.", "support"],
    ],
  },
];

export const anetDepartmentSeeds: DepartmentSeed[] = anetDepartmentSeedInput.map((department) => ({
  ...department,
  units: department.units.map(([id, code, name, description, mode]) => ({
    id,
    code,
    name,
    description,
    mode,
  })),
}));

export const anetDepartments: Department[] = anetDepartmentSeeds.map((department) => ({
  id: department.id,
  code: department.code,
  name: department.name,
  description: department.description,
  status: "active",
  units: department.units.map((unit) => ({
    id: unit.id,
    departmentId: department.id,
    code: unit.code,
    name: unit.name,
    description: unit.description,
    mode: unit.mode,
    status: "active",
  })),
}));

export const nationalReferralHospital: Hospital = {
  id: "40000000-0000-4000-8000-000000000001",
  ministryId: "50000000-0000-4000-8000-000000000001",
  name: "ANET National Referral Hospital",
  code: "ANET-NRH",
  level: "national_referral",
  region: "National",
  district: "Central",
  status: "active",
  departments: anetDepartments.map((department) => ({
    ...department,
    hospitalId: "40000000-0000-4000-8000-000000000001",
  })),
};

export const anetHospitalHierarchy: HospitalHierarchy = {
  ministry: {
    id: "50000000-0000-4000-8000-000000000001",
    name: "Ministry of Health",
    code: "MOH",
    oversightRoles: ["ministry_auditor"],
    hospitals: [nationalReferralHospital],
  },
  hospitals: [nationalReferralHospital],
  departments: nationalReferralHospital.departments,
  units: nationalReferralHospital.departments.flatMap((department) => department.units),
};
