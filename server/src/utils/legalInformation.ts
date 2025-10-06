/**
 * Legal information database for women's safety by country
 * Contains information on women's safety laws, protections, and legal resources
 */

interface LegalInfo {
  country: string;
  domesticViolenceLaws: string;
  sexualHarassmentLaws: string;
  workplaceProtections: string;
  reportingProcess: string;
  legalResources: string[];
  legalRating: number; // 0-10 scale, 10 being strongest protections
}

// Comprehensive database of legal information by country
// This information is based on global research sources
export const legalInformationByCountry: Record<string, LegalInfo> = {
  "United States": {
    country: "United States",
    domesticViolenceLaws: "The Violence Against Women Act (VAWA) provides federal funding for investigation and prosecution of violent crimes against women. Each state has specific domestic violence laws, including restraining orders and mandatory arrest policies in many jurisdictions.",
    sexualHarassmentLaws: "Title VII of the Civil Rights Act prohibits sexual harassment in the workplace. Sexual harassment is legally recognized in both 'quid pro quo' and 'hostile work environment' forms.",
    workplaceProtections: "Equal Employment Opportunity Commission (EEOC) enforces workplace discrimination laws. Pregnancy Discrimination Act prohibits discrimination based on pregnancy or childbirth.",
    reportingProcess: "Domestic violence: Contact local police (911) or National Domestic Violence Hotline (1-800-799-7233). Sexual harassment: File a complaint with the EEOC within 180 days of the incident.",
    legalResources: [
      "National Domestic Violence Hotline: 1-800-799-7233",
      "RAINN (Rape, Abuse & Incest National Network): 1-800-656-4673",
      "EEOC: 1-800-669-4000"
    ],
    legalRating: 8
  },
  "United Kingdom": {
    country: "United Kingdom",
    domesticViolenceLaws: "Domestic Abuse Act 2021 strengthened protections for victims and created a statutory definition of domestic abuse. Clare's Law allows police to disclose information about partner's violent history.",
    sexualHarassmentLaws: "Protected under the Equality Act 2010. Sexual harassment is defined as unwanted conduct of a sexual nature that violates dignity or creates intimidating, hostile environment.",
    workplaceProtections: "Equality Act 2010 protects women from discrimination based on sex, pregnancy, or maternity. Equal pay legislation requires equal pay for equal work.",
    reportingProcess: "Domestic violence: Contact police (999) or National Domestic Abuse Helpline (0808 2000 247). Sexual harassment: Report to employer's HR department, then consider Employment Tribunal if unresolved.",
    legalResources: [
      "National Domestic Abuse Helpline: 0808 2000 247",
      "Rape Crisis England & Wales: 0808 802 9999",
      "Rights of Women legal advice: 020 7251 6577"
    ],
    legalRating: 9
  },
  "India": {
    country: "India",
    domesticViolenceLaws: "Protection of Women from Domestic Violence Act (2005) criminalizes physical, sexual, verbal, emotional, and economic abuse. Provides for protection officers and shelter homes.",
    sexualHarassmentLaws: "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act (2013) requires employers to establish Internal Complaints Committees and follow specific procedures.",
    workplaceProtections: "Maternity Benefit (Amendment) Act (2017) provides 26 weeks of paid maternity leave. Equal Remuneration Act (1976) mandates equal pay for equal work.",
    reportingProcess: "Domestic violence: File DIR (Domestic Incident Report) with protection officer, police, or magistrate. Sexual harassment: File complaint with workplace Internal Complaints Committee or Local Complaints Committee.",
    legalResources: [
      "National Commission for Women: 011-26942369",
      "Women Helpline (All India): 1091",
      "Women Helpline (Domestic Abuse): 181"
    ],
    legalRating: 6
  },
  "Australia": {
    country: "Australia",
    domesticViolenceLaws: "Family Law Act includes provisions for domestic violence orders (DVOs). National Domestic Violence Order Scheme ensures DVOs made in one state/territory are recognized across Australia.",
    sexualHarassmentLaws: "Sexual harassment is prohibited under the Sex Discrimination Act 1984. Includes unwelcome sexual advances, requests for sexual favors, or other conduct of a sexual nature.",
    workplaceProtections: "Fair Work Act 2009 includes protections against discrimination. Workplace Gender Equality Act 2012 promotes gender equality in workplaces.",
    reportingProcess: "Domestic violence: Contact police (000) or 1800RESPECT (1800 737 732). Sexual harassment: File complaint with Australian Human Rights Commission within 12 months.",
    legalResources: [
      "1800RESPECT: 1800 737 732",
      "Australian Human Rights Commission: 1300 656 419",
      "Women's Legal Services Australia: state-specific numbers"
    ],
    legalRating: 9
  },
  "Japan": {
    country: "Japan",
    domesticViolenceLaws: "Act on the Prevention of Spousal Violence and the Protection of Victims provides for protection orders and support services. Orders can ban abusers from approaching victims for 6 months.",
    sexualHarassmentLaws: "Equal Employment Opportunity Law prohibits sexual harassment in the workplace, divided into quid pro quo and hostile environment types.",
    workplaceProtections: "Labor Standards Act and Child Care and Family Care Leave Law provide for maternity leave and prohibit dismissal due to pregnancy or childbirth.",
    reportingProcess: "Domestic violence: Contact Spousal Violence Counseling and Support Center or police (110). Sexual harassment: Consult company's harassment desk or labor bureau.",
    legalResources: [
      "Police Emergency: 110",
      "Women's Consulting Offices in each prefecture",
      "Japan Legal Support Center (Houterasu): 0570-078374"
    ],
    legalRating: 7
  },
  "Sweden": {
    country: "Sweden",
    domesticViolenceLaws: "Gross violation of integrity law (1998) recognizes repeated violations by intimate partners as a specific crime with severe penalties. Restraining orders available for protection.",
    sexualHarassmentLaws: "Discrimination Act prohibits sexual harassment in workplaces and educational institutions. 2018 consent law defines sex without explicit consent as rape, regardless of violence/threats.",
    workplaceProtections: "Parental leave provides 480 days per child, with 90 days reserved for each parent. Discrimination Act prohibits discrimination based on gender or parental status.",
    reportingProcess: "Domestic violence: Contact police (112) or National Women's Helpline (020-50 50 50). Sexual harassment: Report to employer, union representative, or Equality Ombudsman.",
    legalResources: [
      "National Women's Helpline: 020-50 50 50",
      "Victim Support Sweden: 0200-21 20 19",
      "Equality Ombudsman: 08-120 20 700"
    ],
    legalRating: 10
  },
  "Brazil": {
    country: "Brazil",
    domesticViolenceLaws: "Maria da Penha Law (2006) creates special courts for domestic violence and provides for protective measures, shelters, and rehabilitation programs for abusers.",
    sexualHarassmentLaws: "Sexual harassment is a criminal offense under the Penal Code, punishable by 1-2 years imprisonment, increased if victim is under 18.",
    workplaceProtections: "CLT (Labor Law Consolidation) provides 120 days of paid maternity leave, job security during pregnancy and for 5 months after birth.",
    reportingProcess: "Domestic violence: Contact specialized women's police stations (Delegacias da Mulher) or call 180. Sexual harassment: Report to police or call 180.",
    legalResources: [
      "Central de Atendimento à Mulher: 180",
      "Police Emergency: 190",
      "Specialized Women's Police Stations in major cities"
    ],
    legalRating: 7
  },
  "France": {
    country: "France",
    domesticViolenceLaws: "Law against domestic violence allows emergency removal of abuser from home, electronic monitoring of offenders, and restraining orders. 2019 law introduces additional protections.",
    sexualHarassmentLaws: "Sexual harassment is defined in both Labor Code and Penal Code, with fines up to €30,000 and 2 years imprisonment. 2018 law adds prohibition of street harassment.",
    workplaceProtections: "Labor Code prohibits discrimination based on gender. Parental leave provides 16 weeks for first child (extended for additional children).",
    reportingProcess: "Domestic violence: Contact police (17) or violence against women info service (3919). Sexual harassment: Report to employer, labor inspector, or police.",
    legalResources: [
      "Violence Against Women Info Service: 3919",
      "Police Emergency: 17",
      "SOS Helpline: 08VICTIMES (08 842 846 37)"
    ],
    legalRating: 9
  },
  "South Africa": {
    country: "South Africa",
    domesticViolenceLaws: "Domestic Violence Act (1998) defines domestic violence broadly and allows victims to apply for protection orders. Criminal Law (Sexual Offences) Amendment Act (2007) expands definition of sexual offenses.",
    sexualHarassmentLaws: "Employment Equity Act and Code of Good Practice on Handling Sexual Harassment Cases provide framework for addressing workplace harassment.",
    workplaceProtections: "Basic Conditions of Employment Act provides for 4 months unpaid maternity leave. Employment Equity Act prohibits discrimination based on gender or pregnancy.",
    reportingProcess: "Domestic violence: Apply for protection order at magistrate's court or contact police (10111). Sexual harassment: Report to employer, CCMA, or Equality Court.",
    legalResources: [
      "GBV Command Centre: 0800 428 428 or *120*7867# (free from mobile)",
      "People Opposed to Woman Abuse: 011 642 4345",
      "Lifeline: 0861 322 322"
    ],
    legalRating: 6
  },
  "Nigeria": {
    country: "Nigeria",
    domesticViolenceLaws: "Violence Against Persons Prohibition Act (2015) criminalizes domestic violence, but only applies in Federal Capital Territory. Some states have enacted similar laws.",
    sexualHarassmentLaws: "Sexual Harassment in Tertiary Educational Institutions Prohibition Act (2019) addresses harassment in educational settings. General workplace protections vary by state.",
    workplaceProtections: "Labor Act provides for 12 weeks maternity leave at 50% pay. Discrimination against women in employment remains common despite constitutional equality provision.",
    reportingProcess: "Domestic violence: Contact nearest police station or NAPTIP (National Agency for the Prohibition of Trafficking in Persons). Sexual harassment: Report to police or state agency.",
    legalResources: [
      "NAPTIP Hotline: 0800 CALL NAPTIP (0800 2255 6284)",
      "Women's Rights Advancement and Protection Alternative (WRAPA): various state offices",
      "Police Emergency: 112"
    ],
    legalRating: 4
  },
  "Afghanistan": {
    country: "Afghanistan",
    domesticViolenceLaws: "Following Taliban takeover in 2021, the 2009 Elimination of Violence Against Women law is no longer enforced. Domestic violence cases are typically handled through family or informal courts.",
    sexualHarassmentLaws: "No specific laws protecting against sexual harassment are currently enforced.",
    workplaceProtections: "Women face severe restrictions on working outside the home and must be accompanied by male guardians in public spaces.",
    reportingProcess: "Women are discouraged from reporting abuse cases to authorities and are often directed to seek family intervention instead.",
    legalResources: [
      "International NGO support where available",
      "UN Women Afghanistan (limited operation)"
    ],
    legalRating: 1
  }
};

/**
 * Get legal information for a specific country
 * @param country The country name to get legal information for
 * @returns Legal information for the specified country or undefined if not found
 */
export const getLegalInformation = (country: string): LegalInfo | undefined => {
  // Try exact match first
  if (legalInformationByCountry[country]) {
    return legalInformationByCountry[country];
  }
  
  // Try case-insensitive match
  const lowerCaseCountry = country.toLowerCase();
  const match = Object.keys(legalInformationByCountry).find(
    c => c.toLowerCase() === lowerCaseCountry
  );
  
  return match ? legalInformationByCountry[match] : undefined;
};

/**
 * Get a list of all countries with legal information
 * @returns Array of country names
 */
export const getAllCountriesWithLegalInfo = (): string[] => {
  return Object.keys(legalInformationByCountry);
};

/**
 * Get legal recommendations based on current country
 * @param country The country the user is in or traveling to
 * @returns Array of legal recommendations
 */
export const getLegalRecommendations = (country: string): string[] => {
  const legalInfo = getLegalInformation(country);
  const recommendations: string[] = [];
  
  if (!legalInfo) {
    // Generic recommendations if country not found
    return [
      "Research local laws and women's rights before traveling",
      "Keep embassy or consulate contact information handy",
      "Register your travel with your country's embassy or consulate",
      "Have a communication plan with trusted contacts",
      "Save local emergency numbers in your phone"
    ];
  }
  
  // Add country-specific recommendations
  if (legalInfo.legalRating < 5) {
    recommendations.push("Exercise heightened caution as legal protections for women are limited");
    recommendations.push("Consider traveling with a companion when possible");
    recommendations.push("Keep your country's embassy or consulate contact information readily available");
  }
  
  if (legalInfo.domesticViolenceLaws.includes("no ") || legalInfo.domesticViolenceLaws.includes("Not ")) {
    recommendations.push("Be aware that legal protections against domestic violence are limited");
  }
  
  if (legalInfo.sexualHarassmentLaws.includes("no ") || legalInfo.sexualHarassmentLaws.includes("Not ")) {
    recommendations.push("Limited legal recourse exists for sexual harassment incidents");
  }
  
  // Add reporting process information
  recommendations.push(`Reporting process: ${legalInfo.reportingProcess}`);
  
  // Add resources
  recommendations.push("Available legal resources:");
  legalInfo.legalResources.forEach(resource => {
    recommendations.push(`- ${resource}`);
  });
  
  return recommendations;
};

/**
 * Get emergency contact information for a specific country
 * Based on international emergency number database
 */
export const getEmergencyContacts = (country: string): Record<string, string> => {
  const emergencyNumbers: Record<string, Record<string, string>> = {
    "United States": {
      "General Emergency": "911",
      "Police": "911",
      "Ambulance": "911",
      "Fire": "911",
      "Domestic Violence Hotline": "1-800-799-7233"
    },
    "United Kingdom": {
      "General Emergency": "999 or 112",
      "Police": "999 or 112",
      "Ambulance": "999 or 112",
      "Fire": "999 or 112",
      "Domestic Violence Helpline": "0808 2000 247"
    },
    "India": {
      "General Emergency": "112",
      "Police": "100",
      "Ambulance": "108",
      "Fire": "101",
      "Women's Helpline": "1091",
      "Domestic Abuse Helpline": "181"
    },
    "Australia": {
      "General Emergency": "000 or 112",
      "Police": "000 or 112",
      "Ambulance": "000 or 112",
      "Fire": "000 or 112",
      "Domestic Violence": "1800 737 732"
    },
    "Japan": {
      "General Emergency": "110",
      "Police": "110",
      "Ambulance": "119",
      "Fire": "119"
    },
    "Sweden": {
      "General Emergency": "112",
      "Police": "112",
      "Ambulance": "112",
      "Fire": "112",
      "Women's Helpline": "020-50 50 50"
    },
    "Brazil": {
      "General Emergency": "190",
      "Police": "190",
      "Ambulance": "192",
      "Fire": "193",
      "Women's Support": "180"
    },
    "France": {
      "General Emergency": "112",
      "Police": "17",
      "Ambulance": "15",
      "Fire": "18",
      "Women's Violence Support": "3919"
    },
    "South Africa": {
      "General Emergency": "10111",
      "Police": "10111",
      "Ambulance": "10177",
      "Fire": "10177",
      "GBV Command Centre": "0800 428 428"
    },
    "Nigeria": {
      "General Emergency": "112",
      "Police": "112",
      "Ambulance": "112",
      "Fire": "112",
      "NAPTIP Helpline": "0800 2255 6284"
    },
    "Afghanistan": {
      "Police": "119",
      "Ambulance": "112",
      "Fire": "119"
    }
  };
  
  // Default emergency numbers if country not found
  const defaultNumbers = {
    "General Emergency": "112 (works in most countries)",
    "Police": "Check local information",
    "Ambulance": "Check local information",
    "Fire": "Check local information"
  };
  
  // Try exact match first
  if (emergencyNumbers[country]) {
    return emergencyNumbers[country];
  }
  
  // Try case-insensitive match
  const lowerCaseCountry = country.toLowerCase();
  const match = Object.keys(emergencyNumbers).find(
    c => c.toLowerCase() === lowerCaseCountry
  );
  
  return match ? emergencyNumbers[match] : defaultNumbers;
};
