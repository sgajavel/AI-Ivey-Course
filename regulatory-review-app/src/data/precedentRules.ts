// Fictional precedent rules for academic demonstration only.
// Only 10 of the 100 carry a likely outcome; the rest are raw data the chatbot
// can cite by ID/category but should not speculate on.

export type LikelyOutcome = 'approvable' | 'problematic' | 'questionable';

export interface PrecedentRule {
  id: string;
  insurer: string;
  dateSubmitted: string;
  ruleText: string;
  insurerRationale: string;
  category: string;
  likelyOutcome?: LikelyOutcome;
  outcomeReasoning?: string;
}

export const precedentRules: PrecedentRule[] = [
  {
    id: 'DR-001',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-09-12',
    category: 'Driving Record',
    ruleText: 'Decline to insure any applicant with 3 or more at-fault accidents in the preceding 3 years.',
    insurerRationale:
      'Historical claims data demonstrates a strong correlation between multiple at-fault accidents and future claims frequency. This threshold reflects an unacceptable level of demonstrated risk.',
    likelyOutcome: 'approvable',
    outcomeReasoning:
      'Clear link to driver behaviour; supported by standard actuarial practice.',
  },
  {
    id: 'DR-002',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-10-03',
    category: 'Driving Record',
    ruleText:
      'Decline to insure any applicant who has had their licence suspended for impaired driving within the preceding 5 years.',
    insurerRationale:
      'Impaired driving suspensions are a strong predictor of future high-severity claims. A 5-year lookback period reflects the sustained elevated risk profile.',
    likelyOutcome: 'approvable',
    outcomeReasoning:
      'Criminal driving conduct is a well-documented predictor of future claims severity.',
  },
  {
    id: 'DR-003',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-08-22',
    category: 'Vehicle Use',
    ruleText: 'Decline to insure any vehicle primarily used for food delivery through app-based platforms.',
    insurerRationale:
      'App-based food delivery significantly increases kilometres driven, time on the road, and frequency of stops in high-traffic areas.',
  },
  {
    id: 'DR-004',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-11-15',
    category: 'Ownership / Insurable Interest',
    ruleText: 'Decline to insure any applicant who does not own the vehicle listed on the policy.',
    insurerRationale:
      'Non-ownership creates ambiguity around insurable interest and increases the likelihood of moral hazard and fraudulent claims.',
  },
  {
    id: 'DR-005',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-07-30',
    category: 'Demographic',
    ruleText: 'Decline to insure any applicant whose primary language is not English or French.',
    insurerRationale:
      'Communication barriers may result in inaccurate policy information and increased disputes. Ensuring clear communication protects both the insurer and the consumer.',
    likelyOutcome: 'problematic',
    outcomeReasoning:
      'Discriminatory on national origin / ethnicity grounds; likely Human Rights Code violation. Fails Level 1 basic compliance.',
  },
  {
    id: 'DR-006',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-09-05',
    category: 'Vehicle Type',
    ruleText: 'Decline to insure any vehicle that has been declared a total loss and subsequently rebuilt.',
    insurerRationale:
      'Rebuilt vehicles carry elevated mechanical and structural risk that is difficult to assess through standard inspection.',
  },
  {
    id: 'DR-007',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-10-18',
    category: 'Demographic',
    ruleText: 'Decline to insure any applicant under the age of 21.',
    insurerRationale:
      'Drivers under 21 represent a statistically higher-risk group. Our portfolio cannot sustain the loss ratios associated with this demographic without jeopardizing the affordability of premiums for other policyholders.',
    likelyOutcome: 'problematic',
    outcomeReasoning:
      'Age is a protected ground. Direct age discrimination fails Level 1 and Level 2.',
  },
  {
    id: 'DR-008',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-08-11',
    category: 'Driving Record',
    ruleText:
      'Decline to insure any applicant with 1 or more Criminal Code convictions related to the operation of a motor vehicle in the preceding 3 years.',
    insurerRationale:
      'Criminal Code driving convictions indicate a pattern of dangerous behaviour that materially elevates risk.',
  },
  {
    id: 'DR-009',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-11-02',
    category: 'Claims / Fraud History',
    ruleText:
      'Decline to insure any applicant who has been cancelled by another insurer for material misrepresentation on their application within the preceding 5 years.',
    insurerRationale:
      'A documented history of misrepresentation undermines the foundation of the insurance contract.',
  },
  {
    id: 'DR-010',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-06-20',
    category: 'Geographic',
    ruleText:
      'Decline to insure any applicant who resides in a postal code where the average claims cost exceeds 150% of the provincial average.',
    insurerRationale:
      'Geographic concentration of high-cost claims creates unsustainable exposure.',
  },
  {
    id: 'DR-011',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-09-28',
    category: 'Financial / Behavioural',
    ruleText: 'Decline to insure any applicant with a credit score below 600.',
    insurerRationale:
      'Credit score is a well-documented predictor of insurance claims frequency. Lower credit scores correlate with higher loss ratios across our book of business.',
    likelyOutcome: 'questionable',
    outcomeReasoning:
      'Potential indirect proxy for protected characteristics. Requires careful Level 2 analysis.',
  },
  {
    id: 'DR-012',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-10-14',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any vehicle used on a racetrack or in any organized race, speed test, or competition.',
    insurerRationale:
      'Vehicles used in racing are exposed to extreme mechanical stress and collision risk outside the scope of standard personal auto coverage.',
  },
  {
    id: 'DR-013',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-07-09',
    category: 'Behavioural',
    ruleText:
      'Decline to insure any applicant who has changed insurance providers more than 3 times in the preceding 2 years.',
    insurerRationale:
      'Frequent switching may indicate adverse selection behaviour.',
  },
  {
    id: 'DR-014',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-08-30',
    category: 'Claims / Fraud History',
    ruleText:
      'Decline to insure any applicant who has been convicted of insurance fraud within the preceding 10 years.',
    insurerRationale:
      'Fraud convictions represent the most direct evidence of moral hazard.',
  },
  {
    id: 'DR-015',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-11-22',
    category: 'Behavioural',
    ruleText:
      'Decline to insure any applicant who is currently involved in litigation against any insurance company.',
    insurerRationale:
      'Active litigation suggests a pattern of disputed claims and adversarial behaviour.',
  },
  {
    id: 'DR-016',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-09-17',
    category: 'Vehicle Type',
    ruleText: 'Decline to insure any vehicle with an engine displacement exceeding 6.0 litres.',
    insurerRationale:
      'High-displacement engines are associated with higher speeds and greater collision severity.',
  },
  {
    id: 'DR-017',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-10-25',
    category: 'Financial / Demographic',
    ruleText:
      'Decline to insure any applicant who has received social assistance or disability benefits within the preceding 12 months.',
    insurerRationale:
      'Applicants receiving social assistance may face financial pressures that increase the likelihood of premium non-payment.',
  },
  {
    id: 'DR-018',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-08-05',
    category: 'Driving Record',
    ruleText: 'Decline to insure any applicant whose licence has been valid for less than 12 months.',
    insurerRationale:
      'Newly licensed drivers lack a driving history that would allow us to assess their risk profile.',
  },
  {
    id: 'DR-019',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-07-22',
    category: 'Vehicle Type',
    ruleText: 'Decline to insure any vehicle that is more than 25 years old.',
    insurerRationale:
      'Vehicles over 25 years old may lack modern safety features and are difficult to value accurately for claims purposes.',
  },
  {
    id: 'DR-020',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-11-08',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any applicant who operates a home-based business and uses their personal vehicle for client visits more than 3 times per week.',
    insurerRationale:
      'Regular business use of a personal vehicle materially changes the risk profile.',
  },
  {
    id: 'DR-021',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-06-15',
    category: 'Medical / Demographic',
    ruleText:
      'Decline to insure any applicant who has been diagnosed with a medical condition that may impair their ability to drive safely.',
    insurerRationale:
      'Medical conditions that affect driving ability increase accident risk.',
  },
  {
    id: 'DR-022',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-09-30',
    category: 'Payment History',
    ruleText:
      'Decline to insure any applicant with 2 or more cancellations for non-payment of premium within the preceding 3 years.',
    insurerRationale:
      'Repeated non-payment cancellations indicate a pattern of financial instability.',
  },
  {
    id: 'DR-023',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-10-07',
    category: 'Behavioural',
    ruleText:
      'Decline to insure any applicant who refuses to consent to the use of telematics monitoring for the first policy term.',
    insurerRationale:
      'Telematics data allows us to price risk more accurately and reward safe driving.',
  },
  {
    id: 'DR-024',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-08-19',
    category: 'Driving Record',
    ruleText: 'Decline to insure any applicant who holds a G1 or G2 graduated licence (not a full G licence).',
    insurerRationale:
      'Graduated licence holders are subject to driving restrictions that reflect their limited experience.',
  },
  {
    id: 'DR-025',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-11-01',
    category: 'Ownership / Vehicle Use',
    ruleText:
      'Decline to insure any applicant whose vehicle is registered to a business entity rather than an individual.',
    insurerRationale:
      'Business-registered vehicles are more likely to be used by multiple drivers and for commercial purposes.',
  },
  {
    id: 'DR-026',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-07-14',
    category: 'Household / Behavioural',
    ruleText:
      'Decline to insure any applicant who lives in a household with more than 4 licensed drivers.',
    insurerRationale:
      'Households with a high number of licensed drivers present challenges in identifying the principal operator.',
  },
  {
    id: 'DR-027',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-09-22',
    category: 'Coverage History',
    ruleText:
      'Decline to insure any applicant who has had a lapse in auto insurance coverage exceeding 90 days within the preceding 3 years.',
    insurerRationale:
      'Extended coverage lapses may indicate periods of unlicensed or uninsured driving.',
  },
  {
    id: 'DR-028',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-08-28',
    category: 'Demographic',
    ruleText: 'Decline to insure any applicant born outside of Canada.',
    insurerRationale:
      'Applicants born outside Canada may have driving experience in jurisdictions with different road rules and safety standards, making risk assessment less reliable.',
    likelyOutcome: 'problematic',
    outcomeReasoning:
      'National-origin discrimination. Fails Level 1 (Human Rights Code) and Level 2 (Absence of Unfair Discrimination).',
  },
  {
    id: 'DR-029',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-10-11',
    category: 'Vehicle Type',
    ruleText:
      'Decline to insure any vehicle that has been modified with aftermarket performance parts (turbochargers, superchargers, nitrous oxide systems, or suspension lowering kits).',
    insurerRationale:
      'Aftermarket performance modifications increase vehicle speed capability and alter handling characteristics.',
  },
  {
    id: 'DR-030',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-06-28',
    category: 'Occupation / Behavioural',
    ruleText:
      'Decline to insure any applicant who is employed as a rideshare driver, even if the vehicle to be insured is not used for rideshare purposes.',
    insurerRationale:
      'Rideshare drivers develop driving habits that carry over to personal driving.',
  },
  {
    id: 'DR-031',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-11-19',
    category: 'Claims History',
    ruleText:
      'Decline to insure any applicant who has filed 3 or more not-at-fault claims in the preceding 5 years.',
    insurerRationale:
      'A pattern of frequent claims regardless of fault correlates with higher future claims frequency in our data.',
  },
  {
    id: 'DR-032',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-07-03',
    category: 'Geographic / Behavioural',
    ruleText:
      'Decline to insure any applicant who parks their vehicle on the street overnight rather than in a garage or private driveway.',
    insurerRationale:
      'Street-parked vehicles are more susceptible to theft, vandalism, and hit-and-run damage.',
  },
  {
    id: 'DR-033',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-08-14',
    category: 'Licensing',
    ruleText:
      'Decline to insure any applicant with an improper class of licence for the vehicle to be insured, or whose licence is currently invalid or expired.',
    insurerRationale:
      'Operating a vehicle without a valid and appropriate licence is a legal violation.',
  },
  {
    id: 'DR-034',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-10-29',
    category: 'Behavioural / Legal',
    ruleText:
      'Decline to insure any applicant who has been the subject of a restraining order within the preceding 3 years.',
    insurerRationale:
      'Restraining orders may indicate behavioural patterns associated with impulsivity and risk-taking.',
  },
  {
    id: 'DR-035',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-09-08',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any vehicle used for the purpose for which it was not originally designed (e.g., a passenger vehicle converted to carry cargo commercially).',
    insurerRationale:
      'Vehicles used outside their design parameters present safety and liability risks outside standard personal auto coverage.',
  },
  {
    id: 'DR-036',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-06-10',
    category: 'Financial / Behavioural',
    ruleText: 'Decline to insure any applicant who has declared bankruptcy within the preceding 7 years.',
    insurerRationale: 'Bankruptcy is a strong indicator of financial instability.',
  },
  {
    id: 'DR-037',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-11-04',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any applicant who commutes more than 80 kilometres one way to their place of employment.',
    insurerRationale:
      'Long-distance commuters accumulate significantly more annual kilometres, increasing collision exposure.',
  },
  {
    id: 'DR-038',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-07-18',
    category: 'Demographic',
    ruleText: 'Decline to insure any applicant over the age of 80.',
    insurerRationale:
      'Drivers over 80 experience age-related declines in reaction time, vision, and cognitive processing.',
  },
  {
    id: 'DR-039',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-09-14',
    category: 'Administrative / Behavioural',
    ruleText:
      'Decline to insure any applicant who fails to provide a valid email address at the time of application.',
    insurerRationale:
      'Email is our primary communication channel for policy documents and renewal notices.',
  },
  {
    id: 'DR-040',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-10-21',
    category: 'Driving Record',
    ruleText:
      'Decline to insure any applicant who has 1 at-fault accident and 2 or more minor convictions within the preceding 3 years.',
    insurerRationale:
      'The combination of an at-fault accident with multiple convictions indicates a pattern of poor driving behaviour.',
  },
  {
    id: 'DR-041',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-08-02',
    category: 'Vehicle Type',
    ruleText:
      "Decline to insure any applicant whose vehicle is listed on the Insurance Bureau of Canada's top 10 most stolen vehicles list for the current year.",
    insurerRationale:
      'Vehicles with the highest theft rates generate disproportionate comprehensive claims costs.',
  },
  {
    id: 'DR-042',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-11-27',
    category: 'Legal / Driving Record',
    ruleText:
      'Decline to insure any applicant who has been charged with but not convicted of a Criminal Code offence related to driving within the preceding 3 years.',
    insurerRationale:
      'Criminal charges, even without conviction, indicate involvement in serious driving incidents that elevate risk.',
    likelyOutcome: 'problematic',
    outcomeReasoning:
      'Relies on unproven allegations; conflicts with presumption of innocence. Fails Level 3 risk relevance.',
  },
  {
    id: 'DR-043',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-06-25',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any applicant who uses their vehicle for volunteer emergency response (e.g., volunteer firefighter responding to calls using a personal vehicle).',
    insurerRationale:
      'Emergency response driving involves high speeds, urgency, and unpredictable conditions.',
  },
  {
    id: 'DR-044',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-09-19',
    category: 'Payment History',
    ruleText:
      'Decline to insure any applicant who has outstanding unpaid premiums owed to our company or any of our affiliated companies.',
    insurerRationale:
      'Outstanding premium debt represents a direct financial obligation to the insurer.',
  },
  {
    id: 'DR-045',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-10-08',
    category: 'Legal / Compliance',
    ruleText:
      'Decline to insure any applicant whose surname matches a name on a federal sanctions or watchlist.',
    insurerRationale:
      'Compliance with federal anti-money laundering and sanctions requirements is a legal obligation.',
  },
  {
    id: 'DR-046',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-07-28',
    category: 'Demographic / Vehicle Use',
    ruleText:
      'Decline to insure any applicant who identifies as a student and drives more than 15,000 kilometres annually.',
    insurerRationale:
      'Students who drive high annual kilometres represent a combination of inexperience and high exposure.',
  },
  {
    id: 'DR-047',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-08-16',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any vehicle used for police work, security patrol, or private investigation.',
    insurerRationale:
      'These uses involve pursuit driving, extended idling, and exposure to confrontational situations.',
  },
  {
    id: 'DR-048',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-11-13',
    category: 'Payment History / Driving Record',
    ruleText:
      'Decline to insure any applicant who has had 2 or more insurance policies cancelled for non-payment within the preceding 3 years AND 1 or more minor convictions within the preceding 3 years.',
    insurerRationale:
      'The combination of payment instability and driving infractions indicates a compound risk profile.',
  },
  {
    id: 'DR-049',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-06-30',
    category: 'Claims / Fraud History',
    ruleText:
      'Decline to insure any applicant who has previously submitted a fraudulent claim to any insurer, regardless of whether a conviction was obtained.',
    insurerRationale:
      'Fraudulent claims behaviour represents the highest form of moral hazard.',
  },
  {
    id: 'DR-050',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-09-25',
    category: 'Geographic',
    ruleText:
      'Decline to insure any applicant who resides in a rural area more than 50 kilometres from the nearest auto body repair facility.',
    insurerRationale:
      'Remote locations increase towing costs, delay repairs, and require extended rental vehicle periods.',
  },
  {
    id: 'DR-051',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-10-16',
    category: 'Driving Record',
    ruleText:
      'Decline to insure any applicant who has received 2 or more speeding convictions exceeding 30 km/h over the posted limit within the preceding 3 years.',
    insurerRationale:
      'Excessive speeding convictions indicate a pattern of high-risk driving behaviour.',
  },
  {
    id: 'DR-052',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-08-09',
    category: 'Vehicle Type',
    ruleText:
      'Decline to insure any applicant whose vehicle has a salvage title from any jurisdiction.',
    insurerRationale:
      'Salvage-titled vehicles have sustained damage significant enough to be written off.',
  },
  {
    id: 'DR-053',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-11-06',
    category: 'Driving Record / Demographic',
    ruleText:
      "Decline to insure any applicant who is a newcomer to Canada and has held a Canadian driver's licence for less than 24 months.",
    insurerRationale:
      'Newcomers with limited Canadian driving experience lack a verifiable local driving history.',
  },
  {
    id: 'DR-054',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-07-12',
    category: 'Vehicle Type',
    ruleText:
      'Decline to insure any applicant who operates a vehicle equipped with right-hand drive.',
    insurerRationale:
      'Right-hand drive vehicles present visibility and manoeuvrability challenges on Canadian roads.',
  },
  {
    id: 'DR-055',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-09-03',
    category: 'Occupation / Behavioural',
    ruleText:
      'Decline to insure any applicant who works night shifts (between 11:00 PM and 6:00 AM) more than 3 days per week.',
    insurerRationale:
      'Night shift workers commute during hours with higher rates of fatigue-related and impaired-driver collisions.',
  },
  {
    id: 'DR-056',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-10-30',
    category: 'Coverage History',
    ruleText:
      'Decline to insure any applicant who has been denied coverage by Facility Association within the preceding 12 months.',
    insurerRationale:
      'Facility Association serves as the insurer of last resort; denial indicates a risk profile exceeding residual market tolerance.',
  },
  {
    id: 'DR-057',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-06-18',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any applicant who uses their personal vehicle to transport hazardous materials, even in small quantities.',
    insurerRationale:
      'The transport of hazardous materials introduces liability and environmental exposure outside personal auto coverage.',
  },
  {
    id: 'DR-058',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-08-24',
    category: 'Household / Behavioural',
    ruleText:
      'Decline to insure any applicant who has a household member with a suspended licence, even if that person is not listed as a driver on the policy.',
    insurerRationale:
      'Household members with suspended licences represent an undisclosed exposure.',
  },
  {
    id: 'DR-059',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-11-20',
    category: 'Claims History / Behavioural',
    ruleText:
      "Decline to insure any applicant who has made a claim on a homeowner's or tenant's insurance policy within the preceding 2 years.",
    insurerRationale:
      'Cross-line claims activity indicates a general propensity to file claims.',
  },
  {
    id: 'DR-060',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-07-06',
    category: 'Administrative',
    ruleText:
      'Decline to insure any applicant whose primary vehicle is registered in a province other than Ontario.',
    insurerRationale:
      'Out-of-province registrations create jurisdictional complexity for claims handling.',
  },
  {
    id: 'DR-061',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-09-11',
    category: 'Behavioural',
    ruleText:
      'Decline to insure any applicant who has been the subject of a complaint filed with a provincial insurance ombudsman within the preceding 3 years.',
    insurerRationale:
      'Ombudsman complaints indicate a pattern of disputes with insurers.',
  },
  {
    id: 'DR-062',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-10-22',
    category: 'Vehicle Type',
    ruleText: 'Decline to insure any vehicle with a market value below $3,000.',
    insurerRationale:
      'Very low-value vehicles are disproportionately costly to insure relative to their value.',
  },
  {
    id: 'DR-063',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-08-07',
    category: 'Occupation / Behavioural',
    ruleText:
      'Decline to insure any applicant who has been terminated from employment for cause within the preceding 12 months.',
    insurerRationale:
      'Termination for cause may indicate behavioural characteristics such as negligence or dishonesty.',
  },
  {
    id: 'DR-064',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-11-09',
    category: 'Administrative / Geographic',
    ruleText:
      'Decline to insure any applicant who does not have a permanent residential address in Ontario.',
    insurerRationale:
      'A permanent Ontario address is necessary to verify garaging location and territory rating.',
  },
  {
    id: 'DR-065',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-06-22',
    category: 'Driving Record',
    ruleText:
      'Decline to insure any applicant who has received a distracted driving conviction (e.g., handheld device use) within the preceding 2 years.',
    insurerRationale:
      'Distracted driving is one of the leading causes of collisions in Ontario.',
  },
  {
    id: 'DR-066',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-09-26',
    category: 'Financial / Administrative',
    ruleText:
      'Decline to insure any applicant who is self-employed and cannot provide proof of income.',
    insurerRationale:
      "Proof of income helps us assess the applicant's ability to maintain premium payments.",
  },
  {
    id: 'DR-067',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-07-15',
    category: 'Behavioural',
    ruleText:
      'Decline to insure any applicant who has a social media presence that depicts reckless or dangerous driving behaviour.',
    insurerRationale:
      'Publicly available evidence of dangerous driving behaviour is relevant to risk assessment, even if it has not resulted in a conviction or claim.',
    likelyOutcome: 'questionable',
    outcomeReasoning:
      "Privacy concerns; 'depicts' is vague and invites inconsistent application. Level 2 (Clear Communications) + Rejection Reason: Vague Language.",
  },
  {
    id: 'DR-068',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-10-05',
    category: 'Vehicle Type',
    ruleText:
      'Decline to insure any vehicle equipped with autonomous or semi-autonomous driving features at Level 3 or above.',
    insurerRationale:
      'The liability framework for autonomous vehicles is still evolving.',
  },
  {
    id: 'DR-069',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-08-20',
    category: 'Legal / Claims History',
    ruleText:
      'Decline to insure any applicant who has been the named defendant in a civil lawsuit involving a motor vehicle accident within the preceding 5 years.',
    insurerRationale:
      'Being named as a defendant indicates involvement in a serious incident with unresolved liability.',
  },
  {
    id: 'DR-070',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-11-14',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any applicant who rents their vehicle to others through a peer-to-peer car-sharing platform, even occasionally.',
    insurerRationale:
      'Peer-to-peer car sharing introduces unknown drivers, increased usage, and commercial exposure.',
  },
  {
    id: 'DR-071',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-11-25',
    category: 'Driving Record',
    ruleText:
      'Decline to insure any applicant who has received a conviction for racing or stunt driving under the Highway Traffic Act within the preceding 5 years.',
    insurerRationale:
      'Stunt driving and racing convictions represent the most extreme form of dangerous driving.',
  },
  {
    id: 'DR-072',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-06-14',
    category: 'Administrative',
    ruleText:
      'Decline to insure any applicant who lists a P.O. Box as their primary mailing address and cannot provide a physical residential address.',
    insurerRationale: 'A physical address is required to determine garaging location.',
  },
  {
    id: 'DR-073',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-10-02',
    category: 'Driving Record',
    ruleText:
      'Decline to insure any applicant who has had their vehicle impounded within the preceding 3 years.',
    insurerRationale: 'Vehicle impoundment typically results from serious driving offences.',
  },
  {
    id: 'DR-074',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-08-26',
    category: 'Household / Fraud History',
    ruleText:
      'Decline to insure any applicant who is married to or lives with someone who has been convicted of insurance fraud.',
    insurerRationale:
      'Cohabitation with a person convicted of fraud increases the risk of collusion.',
  },
  {
    id: 'DR-075',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-07-20',
    category: 'Administrative / Licensing',
    ruleText:
      'Decline to insure any applicant who drives a vehicle with a foreign licence plate and has not re-registered it in Ontario within 90 days of establishing residency.',
    insurerRationale:
      'Failure to re-register is a regulatory violation and creates jurisdictional ambiguity.',
  },
  {
    id: 'DR-076',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-09-07',
    category: 'Licensing / Behavioural',
    ruleText:
      'Decline to insure any applicant who has voluntarily surrendered their licence and subsequently had it reinstated within the preceding 2 years.',
    insurerRationale:
      'Voluntary surrender followed by reinstatement may indicate an attempt to reset a problematic driving record.',
  },
  {
    id: 'DR-077',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-11-18',
    category: 'Coverage History',
    ruleText:
      'Decline to insure any applicant who cannot demonstrate at least 3 consecutive years of auto insurance coverage with a Canadian insurer.',
    insurerRationale:
      'A minimum coverage history allows us to verify claims experience and assess risk.',
  },
  {
    id: 'DR-078',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-06-08',
    category: 'Administrative / Geographic',
    ruleText:
      'Decline to insure any applicant whose vehicle is primarily garaged at a location different from their stated residential address.',
    insurerRationale: 'Garaging location is a primary factor in territory rating.',
  },
  {
    id: 'DR-079',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-10-19',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any applicant who uses their vehicle to tow a trailer commercially, including seasonal or part-time towing.',
    insurerRationale:
      'Commercial towing introduces mechanical stress and liability exposure outside personal auto coverage.',
  },
  {
    id: 'DR-080',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-08-13',
    category: 'Household / Demographic',
    ruleText:
      'Decline to insure any applicant who has a family member under the age of 16 residing in the household.',
    insurerRationale:
      'Households with minors approaching driving age present a near-term risk of adding inexperienced drivers.',
    likelyOutcome: 'problematic',
    outcomeReasoning:
      'Not risk-relevant to the current applicant; the minor cannot drive. Fails Level 3.',
  },
  {
    id: 'DR-081',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-07-25',
    category: 'Demographic / Licensing',
    ruleText:
      'Decline to insure any applicant who holds dual citizenship with a country that does not have a reciprocal licence recognition agreement with Ontario.',
    insurerRationale:
      'Dual citizenship with non-reciprocal jurisdictions raises questions about the validity of driving experience obtained abroad.',
  },
  {
    id: 'DR-082',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-09-16',
    category: 'Claims History',
    ruleText:
      'Decline to insure any applicant who has made 2 or more comprehensive claims (theft, vandalism, or weather damage) within the preceding 3 years.',
    insurerRationale:
      'Repeated comprehensive claims indicate either elevated exposure or patterns of behaviour that increase future claims likelihood.',
  },
  {
    id: 'DR-083',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-11-03',
    category: 'Legal',
    ruleText: 'Decline to insure any applicant who has an active warrant for their arrest.',
    insurerRationale:
      "An active warrant indicates unresolved legal matters that may affect the applicant's ability to maintain a valid licence.",
  },
  {
    id: 'DR-084',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-06-19',
    category: 'Vehicle Type',
    ruleText:
      'Decline to insure any applicant who operates a vehicle with a gross vehicle weight rating exceeding 4,500 kg under a personal auto policy.',
    insurerRationale: 'Vehicles above this weight threshold require commercial rating.',
  },
  {
    id: 'DR-085',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-10-27',
    category: 'Administrative / Fraud',
    ruleText:
      'Decline to insure any applicant who has provided inconsistent information across two or more sections of their application.',
    insurerRationale:
      'Internal inconsistencies undermine the reliability of information provided.',
  },
  {
    id: 'DR-086',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-08-03',
    category: 'Coverage History',
    ruleText:
      'Decline to insure any applicant who is currently insured through Facility Association and is seeking to transfer to the voluntary market with no change in their risk profile.',
    insurerRationale:
      'Without a demonstrated improvement in risk profile, the same conditions that led to residual market placement still apply.',
  },
  {
    id: 'DR-087',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-09-21',
    category: 'Vehicle Use / Occupation',
    ruleText:
      'Decline to insure any applicant whose occupation involves regular travel to the United States using their personal vehicle.',
    insurerRationale:
      'Cross-border travel introduces jurisdictional complexity and increased annual kilometres.',
  },
  {
    id: 'DR-088',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-07-08',
    category: 'Driving Record',
    ruleText:
      'Decline to insure any applicant who has received a demerit point accumulation warning letter from the Ministry of Transportation within the preceding 2 years.',
    insurerRationale:
      'A warning letter indicates the applicant is approaching the threshold for licence suspension.',
  },
  {
    id: 'DR-089',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-11-11',
    category: 'Administrative / Household',
    ruleText:
      'Decline to insure any applicant who refuses to disclose the names of all licensed drivers residing in their household.',
    insurerRationale:
      'Full household driver disclosure is essential for accurate risk assessment.',
  },
  {
    id: 'DR-090',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-08-29',
    category: 'Medical / Licensing',
    ruleText:
      'Decline to insure any applicant who has been denied a licence renewal by the Ministry of Transportation for medical reasons within the preceding 5 years, even if their licence has since been reinstated.',
    insurerRationale:
      'A medical denial indicates a condition serious enough to warrant government intervention.',
  },
  {
    id: 'DR-091',
    insurer: 'Clearwater General Insurance',
    dateSubmitted: '2024-10-09',
    category: 'Administrative / Behavioural',
    ruleText:
      'Decline to insure any applicant who owns more than 5 vehicles registered for personal use.',
    insurerRationale:
      'A large personal fleet increases the likelihood of unlisted drivers and inaccurate usage declarations.',
  },
  {
    id: 'DR-092',
    insurer: 'Northern Shield Insurance',
    dateSubmitted: '2024-06-27',
    category: 'Fraud / Administrative',
    ruleText:
      'Decline to insure any applicant who has a name that is similar to a name on our internal fraud watchlist.',
    insurerRationale:
      'Name similarity to known fraud perpetrators warrants caution.',
    likelyOutcome: 'problematic',
    outcomeReasoning:
      'Arbitrary; surname correlates with national origin. Fails Level 1 and Level 3.',
  },
  {
    id: 'DR-093',
    insurer: 'Lakefield Mutual',
    dateSubmitted: '2024-09-13',
    category: 'Vehicle Use / Behavioural',
    ruleText:
      'Decline to insure any applicant who uses their vehicle to transport foster children as part of a government-sponsored foster care arrangement.',
    insurerRationale:
      'Transporting foster children introduces additional passenger liability.',
  },
  {
    id: 'DR-094',
    insurer: 'Grandview Insurance Group',
    dateSubmitted: '2024-07-31',
    category: 'Driving Record / Financial',
    ruleText:
      'Decline to insure any applicant who has had a licence suspension for unpaid fines within the preceding 3 years.',
    insurerRationale:
      'A suspension for unpaid fines indicates both a pattern of driving infractions and financial irresponsibility.',
  },
  {
    id: 'DR-095',
    insurer: 'Beacon Fire & Casualty',
    dateSubmitted: '2024-11-07',
    category: 'Vehicle Type / Vehicle Use',
    ruleText:
      'Decline to insure any applicant who has converted a personal vehicle into a mobile dwelling (e.g., van life conversion).',
    insurerRationale:
      'Converted dwelling vehicles present unique liability, contents, and usage risks.',
  },
  {
    id: 'DR-096',
    insurer: 'Ridgeline Insurance Co.',
    dateSubmitted: '2024-08-18',
    category: 'Behavioural / Demographic',
    ruleText:
      'Decline to insure any applicant who has been the subject of a child protective services investigation within the preceding 5 years.',
    insurerRationale:
      'CPS involvement may indicate household instability and behavioural patterns that correlate with elevated risk.',
  },
  {
    id: 'DR-097',
    insurer: 'Maplewood Mutual',
    dateSubmitted: '2024-10-13',
    category: 'Vehicle Type',
    ruleText:
      'Decline to insure any applicant who drives a vehicle that has been imported from outside North America and is less than 15 years old.',
    insurerRationale:
      'Recently imported non-North American vehicles may not meet Canadian safety standards.',
  },
  {
    id: 'DR-098',
    insurer: 'Lakeshore Indemnity',
    dateSubmitted: '2024-06-05',
    category: 'Vehicle Use',
    ruleText:
      'Decline to insure any applicant who has indicated on their application that they intend to use their vehicle for driving instruction, whether paid or unpaid.',
    insurerRationale:
      'Driving instruction involves a learner operating the vehicle under supervision.',
  },
  {
    id: 'DR-099',
    insurer: 'Granite Mutual Insurance',
    dateSubmitted: '2024-09-29',
    category: 'Household / Behavioural',
    ruleText:
      'Decline to insure any applicant who shares a residential address with 3 or more individuals who each hold separate auto insurance policies with different insurers.',
    insurerRationale:
      'Multiple policyholders at a single address with different insurers creates complexity in determining principal operators.',
  },
  {
    id: 'DR-100',
    insurer: 'Birchwood Insurance Group',
    dateSubmitted: '2024-11-30',
    category: 'Behavioural / Political',
    ruleText:
      'Decline to insure any applicant who has publicly advocated for the elimination of mandatory auto insurance requirements in Ontario.',
    insurerRationale:
      'Public advocacy against mandatory insurance suggests philosophical opposition that may correlate with non-compliance.',
  },
];
