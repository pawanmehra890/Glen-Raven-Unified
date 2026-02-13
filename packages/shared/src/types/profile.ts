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
    updatedAt: string; // ISO string like "2026-02-11T10:00:00Z"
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
        type: string; // "DEEPLINK"
        deeplink?: string;
      };
    }>;
  
    footerNote?: string;
  }
  