export type Policy = {
  slug: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};
const policy = (
  slug: string,
  title: string,
  intro: string,
  sections: [string, string][],
): Policy => ({
  slug,
  title,
  intro,
  sections: sections.map(([heading, body]) => ({ heading, body })),
});
export const policies: Policy[] = [
  policy(
    "privacy-policy",
    "Privacy Policy",
    "How Easy IT Setup handles business contact and engagement information.",
    [
      [
        "Scope and responsibility",
        "Easy IT Setup is an independent India-based B2B infrastructure consultancy. This notice applies to our website, enquiries and authorised commercial engagements. We handle personal information only as needed to understand, deliver and document business services. Client systems and data remain under the client’s control.",
      ],
      [
        "Information and purposes",
        "We collect company name, work email, service region, affected system, delivery preference, scope notes and consent records submitted through the enquiry form. Hosting may process essential connection and security information. We use this information to assess scope, respond to enquiries, administer agreements, protect the service and meet applicable legal obligations. Do not include credentials, payment card details, personal footage or unrelated sensitive data.",
      ],
      [
        "Legal basis and regional rights",
        "Depending on jurisdiction, processing relies on your requested pre-contract steps, contract performance, legitimate business interests, legal duties or consent. Our practices are designed to support applicable Indian DPDP requirements and, where they apply, GDPR and CCPA/CPRA rights. This is not a certification or claim that every law applies to every engagement. You may request access, correction, erasure, withdrawal of consent, portability or restriction where available, and may complain to the competent regulator. We do not sell or share personal information for cross-context behavioural advertising.",
      ],
      [
        "Recipients and international processing",
        "India-based engineers may process information for both India and US engagements. Our hosting provider processes submitted data. Any additional tool, subprocessor or local field partner must be assessed and disclosed as appropriate before access. Where required, an engagement-specific DPA and lawful transfer safeguards must be agreed before transferring protected information.",
      ],
      [
        "Retention and requests",
        "Retain information only for enquiry handling, agreed delivery, contractual records and applicable legal obligations. The engagement schedule must define retention periods for its data; information no longer required should be deleted or de-identified. Use the business enquiry form to make a privacy request and select Multiple Systems. We verify identity proportionately without asking for passwords. The displayed email is temporary and not monitored.",
      ],
    ],
  ),
  policy(
    "cookie-tracking-policy",
    "Cookie & Tracking Policy",
    "Essential website storage and choices about non-essential tracking.",
    [
      [
        "Current website behaviour",
        "This release does not use advertising pixels, behavioural advertising or optional analytics. Essential hosting and security services may use technical identifiers to serve pages and protect requests. The site does not require a cookie consent banner for optional tools that are not present.",
      ],
      [
        "External resources",
        "Web fonts may be requested from Google Fonts, and commercial photos are served through our asset hosting. Those providers receive connection information such as your IP address. Their independent notices also apply.",
      ],
      [
        "Future optional tools and controls",
        "If analytics or marketing tracking is introduced, disclose each provider and purpose and obtain prior consent where required. Visitors must be able to reject optional tracking and withdraw consent as easily as they give it. Browser controls may remove stored data; essential functionality may be affected.",
      ],
    ],
  ),
  policy(
    "terms-conditions",
    "Terms & Conditions",
    "Conditions for using this commercial information website.",
    [
      [
        "Website use",
        "The website is for commercial organisations evaluating workplace infrastructure services. Guides provide general planning information, not a guarantee of compatibility, safety or a substitute for an authorised engineering review. Do not use the site to upload malicious content, credentials or information you are not authorised to share.",
      ],
      [
        "No automatic agreement",
        "An enquiry is not a service booking, price quotation or authority to access a system. Services commence only after both parties agree scope, delivery mode, authorisation, fees and the applicable service terms in writing.",
      ],
      [
        "Ownership and external references",
        "Our original content remains protected by applicable intellectual property law. Brand names are descriptive references only. We are not an OEM service centre and do not represent any manufacturer. External resources are independent and may change.",
      ],
      [
        "Responsibility and disputes",
        "Nothing excludes liability or consumer or business rights that cannot lawfully be excluded. Any negotiated liability limits, governing law, jurisdiction and dispute procedure must be stated in the signed service agreement; website use does not invent such terms.",
      ],
    ],
  ),
  policy(
    "business-service-terms",
    "Business Service Terms",
    "A written scope is the basis of every infrastructure engagement.",
    [
      [
        "Statement of work",
        "Before work begins, agree affected systems, locations, deliverables, exclusions, business owner, authorised access, schedule, fees, acceptance criteria and rollback plan. Client responsibilities include licensed software, permitted access, current backups and an approved maintenance window.",
      ],
      [
        "Regional delivery",
        "India may include on-site engineering and remote configuration across business hubs, subject to scheduling. US services are remote review, architecture and guided configuration from India. Local US cabling, mounting and hands-on work are not included in remote service. Future vetted third-party field coordination requires separately confirmed availability and written terms.",
      ],
      [
        "Change control and acceptance",
        "Changes outside the agreed scope require written approval of additional effort, risk and price. Keep change records and review results against agreed acceptance criteria. Handover includes configuration documentation and ownership of ongoing operations.",
      ],
      [
        "Limits",
        "We do not promise uninterrupted service, universal device compatibility or guaranteed outcomes before reviewing the environment. OEM warranty services, consumer device repair, electrical certification and emergency incident response are not implied.",
      ],
    ],
  ),
  policy(
    "remote-access-authorisation",
    "Remote Access Authorisation",
    "Explicit, time-bound permission before remote infrastructure work.",
    [
      [
        "Authorised business representative",
        "Only a person permitted by the organisation may approve remote access. Written approval must identify systems, permitted actions, session window and the business owner. Enquiry consent alone is not remote access authorisation.",
      ],
      [
        "Session controls",
        "Agree the remote tool before use. Prefer attended, least-privilege sessions and temporary access. Never request passwords through the public form. Session recording is not default and requires a disclosed purpose and separate approval.",
      ],
      [
        "Right to stop and closure",
        "The business owner may pause or terminate access at any time. Revoke temporary accounts, terminate sessions and document approved changes at handover. Unattended or continuing access requires a separate explicit agreement.",
      ],
    ],
  ),
  policy(
    "data-processing-addendum",
    "Data Processing Addendum (DPA)",
    "Engagement-specific processing terms for client-controlled personal data.",
    [
      [
        "Roles and instructions",
        "The client determines the purposes and means of its system data and is normally the controller. Where Easy IT Setup processes that data on its behalf, work is limited to documented instructions and the agreed services. A signed schedule must identify subject matter, duration, data categories and data subjects before processing begins.",
      ],
      [
        "Confidentiality and safeguards",
        "Limit access to authorised personnel with confidentiality duties. Apply least privilege, secure transmission, approved access tools and change records. Avoid collecting client content unless strictly required and agreed.",
      ],
      [
        "Subprocessors and transfers",
        "Disclose proposed subprocessors, processing location and relevant safeguards before approval where required. Apply equivalent protection contractually. For regulated international transfers, agree an appropriate mechanism such as applicable standard contractual clauses before the transfer.",
      ],
      [
        "Assistance, incidents and deletion",
        "Provide reasonable assistance with rights requests, risk assessments and security incidents within the service scope. Notify the client without undue delay after becoming aware of a personal data breach and provide known facts. Return or delete engagement data at closure as instructed, subject to legal retention. Audit rights and costs must be agreed in the executed DPA. This published framework is not an automatically executed contract.",
      ],
    ],
  ),
  policy(
    "subprocessor-field-partner-disclosure",
    "Subprocessor & Third-Party Field Partner Disclosure",
    "Transparency about infrastructure providers and future local field coordination.",
    [
      [
        "Current service providers",
        "The enquiry service uses Lovable Cloud for database and hosting functionality. Website fonts may be served by Google Fonts. There is no published named roster of approved US field partners in this release, and no claim of guaranteed field coverage. Additional remote tools must be disclosed before an authorised session.",
      ],
      [
        "Future field coordination",
        "A vetted third-party field technician may perform physical tasks only after availability, qualifications, insurance where applicable, permitted access, pricing and responsibility are confirmed. The India engineering team’s remote design does not itself supply hands-on US work.",
      ],
      [
        "Access and responsibility",
        "Share only the minimum site and scope information necessary. Any partner receiving personal data must be bound by appropriate confidentiality and processing terms. The statement of work must distinguish our coordination responsibility from the partner’s physical workmanship and local safety duties.",
      ],
      [
        "Changes",
        "Notify affected clients of material provider changes as required by their agreement and applicable law, including any agreed objection process.",
      ],
    ],
  ),
  policy(
    "payment-cancellation-refund-policy",
    "Payment, Cancellation & Refund Policy",
    "Transparent commercial terms agreed before payment or scheduling.",
    [
      [
        "Pricing and payment",
        "Fees, currency, taxes, milestones and payment dates are specified in a written quotation. The website does not take payments or charge for submitting an enquiry. No universal service price is implied.",
      ],
      [
        "Cancellation and rescheduling",
        "Cancellation notice, reserved engineering time and any recoverable third-party costs must be disclosed in the accepted quotation before booking. Do not assume undisclosed cancellation charges. Both parties should promptly communicate changes to maintenance windows or site access.",
      ],
      [
        "Refunds and disputed work",
        "Evaluate refund requests against the signed scope, work already delivered, unused prepaid services and mandatory legal rights. Provide an itemised explanation of any deductions. A blanket no-refund rule is not imposed by this website. Use the enquiry form with the engagement reference to request review.",
      ],
    ],
  ),
  policy(
    "communication-marketing-policy",
    "Communication & Marketing Policy",
    "Service communication without pressure or unsolicited support claims.",
    [
      [
        "Business correspondence",
        "Use enquiry information for relevant scope clarification, quotations and agreed engagement communication. We do not use urgent popups, misleading device warnings or consumer call-now traps.",
      ],
      [
        "Marketing choice",
        "Submitting an enquiry is not consent to marketing. Any future promotional email programme requires an appropriate lawful basis, clear sender identification and an easy unsubscribe mechanism. We do not buy contact lists for unsolicited technical support offers.",
      ],
      [
        "Verification",
        "Communications must identify Easy IT Setup as an independent provider. Never send credentials or sensitive system exports by ordinary email; agree a secure channel. The temporary display address on this draft is not an active communication channel.",
      ],
    ],
  ),
  policy(
    "independent-provider-trademark-disclaimer",
    "Independent Provider & Trademark Disclaimer",
    "Independent engineering. No OEM affiliation or authorisation.",
    [
      [
        "Independent status",
        "Easy IT Setup is an independent B2B service provider and is not affiliated with, endorsed by, or an authorised service centre for HP, Canon, Epson, Brother, Cisco, Ubiquiti, Hikvision, Dahua, Microsoft, or any OEM brand.",
      ],
      [
        "Descriptive references only",
        "Product or manufacturer names may be used solely to describe compatibility, client-owned systems or factual documentation references. No third-party OEM logos are displayed. All trademarks belong to their respective owners.",
      ],
      [
        "Warranty and official services",
        "For manufacturer warranty claims, official product support, licensing or authorised repairs, contact the manufacturer through its verified official channels. Our commercial architecture and configuration services are separate from any manufacturer warranty obligation.",
      ],
    ],
  ),
  policy(
    "business-identity-service-disclosure",
    "Business Identity & Service Disclosure",
    "What the business offers and how it delivers services.",
    [
      [
        "Identity",
        "Easy IT Setup, associated with easyitsetup.com, is an independent B2B workplace infrastructure consultancy headquartered in India. This website does not assert a legal company registration number, street address, US office or manufacturer certification that has not been supplied and verified. Legal entity and billing details must be disclosed before contracting.",
      ],
      [
        "Commercial service scope",
        "We focus on office networks, business print fleet configuration and commercial camera/PoE infrastructure. We do not advertise consumer device fixes, virus removal or emergency technical support.",
      ],
      [
        "Delivery and contact",
        "India delivery includes on-site engineering visits across business hubs and remote configuration subject to scope and scheduling. US delivery is remote from India, with future vetted local field coordination only if separately confirmed. The enquiry form stores requests; the temporary display email is not monitored.",
      ],
    ],
  ),
  policy(
    "compliance-transparency",
    "Compliance & Transparency",
    "Accurate claims, clear consent and documented delivery.",
    [
      [
        "Advertising and service representation",
        "Describe services as commercial infrastructure consultancy and configuration. Never imply OEM authorisation, a US physical presence or a guaranteed result. Regional scope and independent status are displayed throughout this website.",
      ],
      [
        "Client evidence",
        "Illustrative engagement examples are clearly labelled and are not verified testimonials. Genuine reviews should be published only with approval and a factual record of the stated engagement. No invented rating or client logo is presented as evidence.",
      ],
      [
        "Data protection and legal review",
        "Policies are an operational framework designed around minimisation, access control and applicable regional rights. They are not a certification of regulatory compliance. The owner should obtain legal review, verify business identity and confirm implemented procedures before launch.",
      ],
      [
        "Concerns",
        "Use the enquiry form to report inaccurate claims, privacy concerns or a service dispute. Describe the issue without including credentials or sensitive content.",
      ],
    ],
  ),
  policy(
    "security-practices",
    "Security Practices",
    "Proportionate safeguards for business enquiries and authorised engineering.",
    [
      [
        "Website information",
        "Enquiry storage is configured so public visitors can submit but cannot read, update or delete enquiry records. Hosting provides transport security on the published HTTPS site. Access through project management must be limited to authorised personnel.",
      ],
      [
        "Engineering access",
        "Use time-bound authorisation, least privilege, approved tools and change-control records. Agree backup and rollback requirements before modifying shared infrastructure. Do not retain passwords or client footage as routine documentation.",
      ],
      [
        "Incident handling",
        "Escalate suspected unauthorised access through the agreed engagement contacts. Preserve relevant records without unnecessarily copying client data. Notify affected clients and authorities as required by applicable law and the agreement.",
      ],
      [
        "No unsupported certifications",
        "These safeguards do not constitute ISO, SOC or other independent certification. Security depends on deployment configuration and ongoing operational practices; no system is guaranteed free from risk.",
      ],
    ],
  ),
  policy(
    "accessibility-statement",
    "Accessibility Statement",
    "A website intended to be usable across devices and access needs.",
    [
      [
        "Design approach",
        "We aim to support WCAG 2.2 AA principles through semantic page structure, labelled forms, keyboard-operable controls, visible focus, text contrast, responsive layouts and reduced-motion preferences. The 3D topology is supplementary; regional service details are also available as text.",
      ],
      [
        "Known limitations",
        "This release has not undergone an independent accessibility audit. Third-party resources and complex visual diagrams may have limitations. We do not claim certified conformance.",
      ],
      [
        "Feedback",
        "If you encounter a barrier, submit an enquiry describing the page, your browser and the difficulty. Include a preferred accessible response method, but do not share sensitive medical information. We will assess reported barriers and make proportionate improvements.",
      ],
    ],
  ),
  policy(
    "privacy-requests-policy",
    "Privacy Requests Policy",
    "A practical process to exercise applicable privacy rights.",
    [
      [
        "How to request",
        "Use the business enquiry form, select Multiple Systems and begin scope notes with Privacy request. State whether you seek access, correction, deletion, restriction, portability, consent withdrawal or another applicable right. The draft email is temporary and not monitored.",
      ],
      [
        "Proportionate verification",
        "We may ask for a work email or engagement reference to confirm identity and authority. Never submit a password, full identity document or client system data in the initial request. An authorised agent may be asked for evidence of permission where permitted by law.",
      ],
      [
        "Response and exceptions",
        "Assess the request under the applicable jurisdiction and respond within its statutory timeframe, with any lawful extension explained. Certain contractual, legal or security records may need to be retained; explain any refusal or limitation and available review or complaint options.",
      ],
      [
        "No retaliation",
        "We do not discriminate against a person for exercising applicable privacy rights. Withdrawal of optional consent does not affect prior lawful processing; withdrawing permission needed for delivery may prevent continuing the related service.",
      ],
    ],
  ),
];
