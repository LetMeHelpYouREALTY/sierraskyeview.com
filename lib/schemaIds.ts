export const SITE_URL = "https://www.sierraskyeview.com";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const BHHS_ORGANIZATION_ID = `${SITE_URL}/#bhhs-nevada-properties`;
/** Canonical agent entity @id (#agent). Legacy #realestateagent and #person resolve to the same node. */
export const AGENT_ID = `${SITE_URL}/#agent`;
export const REAL_ESTATE_AGENT_ID = AGENT_ID;
export const PERSON_ID = AGENT_ID;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Link subpage JSON-LD to the canonical agent node in _document.tsx */
export const PAGE_AGENT_REFERENCE = {
  "@context": "https://schema.org",
  "@id": REAL_ESTATE_AGENT_ID,
};

export const CENTURY_COMMUNITIES_SELLER = {
  "@type": "Organization",
  name: "Century Communities",
  url: "https://www.centurycommunities.com/",
};
