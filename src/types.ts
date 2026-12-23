export type PageRoute =
  | 'home'
  | 'marketplace'
  | 'leasing'
  | 'portfolio'
  | 'work'
  | 'mmt'
  | 'dillo'
  | 'galeria'
  | 'info'
  | 'entity'
  | 'admin';

export interface FleetEntity {
  id: string;
  name: string;
  tag: string;
  hostType: string;
  repo: string;
  url: string;
  compliance: string;
  desc: string;
  sector: string;
  status: 'active' | 'syncing' | 'maintenance';
  updatedAt?: string;
  updatedBy?: string;
}

export interface Offer {
  id: string;
  entityId: string;
  sector: string;
  title: string;
  summary: string;
  priceLabel: string;
  marketScope: string;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  createdAt?: string;
  updatedAt?: string;
  authorId?: string;
}

export type LeasingCategory =
  | 'ghost_luxury'
  | 'aviation'
  | 'mmt_clinic'
  | 'mk_ev_courier'
  | 'rec_mobile_factory'
  | 'developer_fleet';

export interface LeasingOffer {
  id: string;
  entityId: string;
  category: LeasingCategory;
  manufacturer: string;
  title: string;
  specs: string;
  priceValue: string;
  monthlyRate: string;
  status: 'pending' | 'approved' | 'rejected';
  authorId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type AgreementType =
  | 'przedumowa'
  | 'partnerstwo_producenta'
  | 'zaliczka_inwestycyjna'
  | 'umowa_sprzedazy';

export interface PartnerAgreement {
  id: string;
  entityId: string;
  agreementType: AgreementType;
  companyName: string;
  subject: string;
  amountLabel: string;
  notes: string;
  status: 'pending' | 'approved' | 'signed' | 'rejected';
  authorId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LicenseRecord {
  id: string;
  code: string;
  entityId: string;
  title: string;
  tier: string;
  marketRule: string;
  termsText: string;
  monthlyFee: string;
  githubPath: string;
  syncStatus: 'synced' | 'pending' | 'local_only';
  version: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface VenueProject {
  id: string;
  entityId: string;
  title: string;
  city: string;
  country: string;
  areaSqm: number;
  budgetEur: number;
  floorplanRef: string;
  notes: string;
  status: 'pending' | 'approved' | 'rejected' | 'deployed';
  authorId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AnalysisResult {
  summary: string;
  complianceNote: string;
  recommendation: string;
  checklist: string[];
}

export interface AnalysisRecord {
  id: string;
  entityId: string;
  topic: string;
  prompt: string;
  resultSummary: string;
  complianceNote: string;
  recommendation: string;
  authorId?: string;
  createdAt?: string;
}

export type GalleryCategory = 'lokal' | 'pojazd' | 'oferta' | 'produkt' | 'inne';

export interface GalleryItem {
  id: string;
  entityId: string;
  category: GalleryCategory;
  title: string;
  caption: string;
  imageUrl: string;
  authorId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SyncLog {
  id: string;
  targetType: 'license' | 'fleet' | 'offer' | 'venue' | 'leasing' | 'agreement' | 'gallery';
  targetId: string;
  repo: string;
  commitMessage: string;
  branch: string;
  status: 'pushed' | 'queued' | 'exported';
  authorId?: string;
  createdAt?: string;
}
