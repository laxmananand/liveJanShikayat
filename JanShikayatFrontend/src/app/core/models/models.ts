export type AppRole = 'SuperAdmin' | 'BranchOfficer' | 'DepartmentHead' | 'CompetentAuthority' | 'Commissioner' | 'DistrictMagistrate' | 'InspectorGeneral' | 'DeputyInspectorGeneral' | 'SuperintendentOfPolice' | 'SubDivisionalOfficer' | 'Dclr' | 'Sdpo' | 'CircleOfficer' | 'ThanaOfficer';

export interface LoginResponse {
  token: string;
  expiresAt: string;
  email: string;
  fullName: string;
  role: AppRole;
  branchId: number | null;
  departmentId: number | null;
  prashakhaId?: number | null;
  officeId?: number | null;
  officeUnitCode?: number | null;
  /** Tbl_UserLogin.MobileNo is missing: the login page asks for one (the user may skip) */
  mobileRequired?: boolean;
}

export interface CurrentUser {
  email: string;
  fullName: string;
  role: AppRole;
  branchId: number | null;
  departmentId: number | null;
  /** Tbl_UserLogin.Prashakha_Id (Mst_Prashakha.ID) for Prashakha logins */
  prashakhaId?: number | null;
  /** Tbl_UserLogin.Office_Id / Office_Unit_Code (vw_Office_Unit) for Commissioner (1), DM (2), IG (3), DIG (4), SP (5), SDO (6), DCLR (7) and DSP / SDPO (8) logins */
  officeId?: number | null;
  officeUnitCode?: number | null;
}

export interface Branch {
  id: number;
  code: string;
  name: string;
  nameHindi?: string;
}

export interface Department {
  id: number;
  code: string;
  name: string;
  nameHindi?: string;
}

// ── Location masters (POST /Master/get-district | get-block | get-panchayat | get-village) ──
export interface MasterApiResponse<T> {
  status: string; // "true" | "false"
  message: string;
  data?: T[];
}

export interface District {
  districtcode: number;
  districtname: string;
}

export interface SubDivision {
  subDivisionCode: number;
  subDivisionName: string;
  subDivisionNameHn?: string;
}

export interface Ward {
  wardCode: number;
  wardName: string;
}

export interface BlockMaster {
  distCode: number;
  blockCode: number;
  blockName: string;
  blockNameHN?: string;
}

export interface Panchayat {
  panchayatCode: number;
  panchayatName: string;
  panchayatNameHnd?: string;
  blockCode: number;
  districtCode: number;
}

export interface Village {
  villcode: number;
  villname: string;
  distcode: number;
  blockcode: number;
}

/** One police station from POST /Master/get-thana (mst_thana); psCode is unique. */
export interface Thana {
  psCode: number;
  policeStation: string;
  districtCode: number;
  subdivisionName: string;
  circleName: string;
}

// ── Applicant (POST /Applicant/save-janshikayat_applicant-details, multipart/form-data) ──
export interface SaveApplicantPayload {
  applicantName: string;
  fatherHusbandName?: string; // optional
  mobileNumber?: string;
  mobileNumber2?: string;
  address: string;
  pinCode?: string; // optional
  emailId?: string;
  applicationDate: string; // yyyy-MM-dd
  village?: number; // optional; left out (saved as NULL) when not selected
  panchayat?: number; // gram panchayat or urban body; optional
  block?: number; // optional
  subDivision?: number; // optional
  district: number;
  thana?: number; // mst_thana.PS_Code; optional
  areaType?: string; // R = Rural, U = Urban; optional
  ward?: number; // optional
  mohalla?: string; // required for Urban
  applicationSource: string; // CPGRAMS | Sankalp Portal | Sahyog Portal | PMO Grievance Portal | Offline | Other
  createdBy?: string;
  photograph: File;
}

export interface SaveApplicantResponse {
  flag: number;
  message: string;
  applicationNo: string | null; // 'JS' + District(3) + Block(4) + serial, e.g. JS23014140001
}

/** One row from GET /Applicant/get-all (usp_getApplicant + base64 document). */
export interface ApplicantRecord {
  id: number;
  applicationNo: string; // tracking number generated on finalise
  applicantName: string;
  fatherHusbandName: string;
  mobileNumber: string;
  mobileNumber2: string;
  address: string;
  pinCode: string;
  emailId: string;
  applicationDate: string | null;
  villageName: string;
  panchayatName: string;
  blockName: string;
  districtName: string;
  thanaCode: number; // mst_thana.PS_Code, 0 = not selected
  policeStation: string; // thana name, '' when not selected
  subDivisionName: string;
  areaType: string; // 'R', 'U' or ''
  wardName: string;
  mohalla: string;
  hasDocument: boolean; // a document was uploaded with the application (fetched on demand: get-document/{id})
  documentSize: number | null; // its size in bytes
  applicationSource: string;
}

/** One row from GET /Applicant/get-remarks/{id} (Tbl_Applicant_Remarks). */
export interface ApplicantRemark {
  id: number;
  applicantId: number;
  remark: string;
  remarkBy: string;
  remarkByRole: string | null; // Mst_Role name: Admin / Saction / Branch
  createdDate: string;
  hasDocument: boolean; // a PDF is attached; fetch it with getRemarkDocument(id)
  remarkByOffice?: string | null; // office / section / branch of the writer's login
  remarkByOfficeId?: number | null; // writer's Mst_Regional_Office.Office_Id, when a regional office
  remarkByUnitCode?: number | null;
}

/**
 * One hop of an application's forward chain (GET /Applicant/forward-history/{id}): level 1 Admin → office,
 * level 2 Commissioner / IG / DIG → DM / SP, and later levels below. parentId is the hop it continues.
 */
export interface ForwardHop {
  id: string;
  parentId: string | null;
  level: number;
  fromLabel: string;
  toOfficeId: number | null; // Mst_Regional_Office.Office_Id, null for branch / section
  toUnitCode?: number | null;
  toLabel: string;
  categoryLabel?: string | null; // category picked when forwarding (level 1)
  branchLabel?: string | null; // शाखा picked when forwarding (level 1)
  complaintTypeLabel?: string | null;
  remarks: string | null;
  forwardedBy: string;
  forwardedAt: string;
}

/** Closure of an application (GET /Applicant/closure/{id}), for the Track popup */
export interface ApplicationClosure {
  applicantId: number;
  closureRemarks: string | null;
  closedBy: string;
  closedAt: string;
  /** Office / branch of the login that closed it */
  closedByOffice: string | null;
}

export interface CompetentAuthorityDesignation {
  id: number;
  code: string;
  title: string;
}

export type ComplaintStatus = 'Registered' | 'Forwarded' | 'Pending' | 'Disposed';

export interface ComplaintListItem {
  id: number;
  complaintNumber: string;
  applicantName: string;
  subject: string;
  complaintDate: string;
  status: ComplaintStatus;
  source: string;
  branchName: string; // empty for complaints submitted online by citizens
  departmentName: string | null;
}

export interface ComplaintDocument {
  id: number;
  fileName: string;
  documentType: string;
  uploadedAt: string;
  downloadUrl: string;
}

export interface ComplaintRemark {
  id: number;
  remarkType: string;
  text: string;
  createdByName: string;
  createdAt: string;
}

export interface ComplaintHistoryEntry {
  fromStatus: string;
  toStatus: string;
  reason: string | null;
  actionByName: string;
  actionAt: string;
}

export interface ComplaintDetail extends ComplaintListItem {
  guardianName: string;
  mobileNumber: string;
  address: string;
  district: string;
  block: string;
  policeStation?: string;
  area?: string;
  email?: string;
  oppositeParty?: string;
  category: string;
  subCategory?: string;
  description: string;
  closureRemarks?: string;
  closedAt?: string;
  documents: ComplaintDocument[];
  remarks: ComplaintRemark[];
  history: ComplaintHistoryEntry[];
}

export interface CreateComplaintPayload {
  applicantName: string;
  guardianName: string;
  mobileNumber: string;
  address: string;
  district: string;
  block: string;
  policeStation?: string;
  area?: string;
  email?: string;
  oppositeParty?: string;
  subject: string;
  category: string;
  subCategory?: string;
  description: string;
  complaintDate?: string;
  source: string;
  branchId: number;
  departmentId?: number;
}

export interface DashboardSummary {
  totalComplaints: number;
  registered: number;
  forwarded: number;
  pending: number;
  disposed: number;
  onlineSubmissions: number;
}

// ---- Public (citizen) portal ----

export interface PublicComplaintPayload {
  applicantName: string;
  guardianName: string;
  mobileNumber: string;
  email?: string;
  address: string;
  district: string;
  block: string;
  policeStation?: string;
  area?: string;
  oppositeParty?: string;
  subject: string;
  category: string;
  subCategory?: string;
  description: string;
  departmentId?: number | null;
  captchaId: string;
  captchaCode: string;
}

export interface Captcha {
  captchaId: string;
  image: string; // data:image/png;base64,...
  expiresInSeconds: number;
}

export interface PublicComplaintCreated {
  complaintNumber: string;
  registeredAt: string;
  status: ComplaintStatus;
  documentAttached: boolean;
}

export interface PublicTimelineEntry {
  status: ComplaintStatus;
  at: string;
}

export interface PublicTracking {
  complaintNumber: string;
  applicantName: string | null;
  status: ComplaintStatus;
  registeredAt: string;
  lastUpdatedAt: string;
  departmentName: string | null;
  departmentNameHindi: string | null;
  closedAt: string | null;
  timeline: PublicTimelineEntry[];
}
