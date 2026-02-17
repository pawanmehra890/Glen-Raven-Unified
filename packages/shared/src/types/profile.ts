export interface TermsAndConditionsResponse {
  docType: string;
  title: string;
  lastUpdated: string;

  sections: Array<{
    id: string;
    heading: string;
    content: string;
    type?: string;
    bullets?: string[];
  }>;

  links?: Array<{
    label: string;
    action: {
      type: string;
      deeplink?: string;
    };
  }>;

  supportEmail?: string;
}

export interface TermsAndConditionsResponse {
  docType: string;
  title: string;
  lastUpdated: string;

  sections: Array<{
    id: string;
    heading: string;
    content: string;
    type?: string;
    bullets?: string[];
  }>;

  links?: Array<{
    label: string;
    action: {
      type: string;
      deeplink?: string;
    };
  }>;

  supportEmail?: string;
}

export interface CustomerCareDetailsResponse {
  updatedAt: string; 
  title: string;

  supportHours: Array<{
    days: string;
    time: string;
  }>;

  contactMethods: Array<{
    type: string;
    label: string;
    value: string;
    ctaText: string;
    action: {
      type: string; 
      deeplink?: string;
    };
  }>;

  footerNote?: string;
}


export interface PrivacyPoliciesAttachment {
  type: string; 
  label?: string; 
  url?: string;
}

export interface PrivacyPoliciesItem {
  id: string;
  title: string;
  icon?: string;
  summary?: string;
  expandedContent?: string;
  attachments?: PrivacyPoliciesAttachment[];
}

export interface PrivacyPoliciesResponse {
  docType: string;
  title: string;
  lastUpdated: string; 
  searchEnabled?: boolean;
  items: PrivacyPoliciesItem[];
  footerNote?: string;
}