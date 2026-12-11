export type GuideCategory = "Office Networks" | "Business Printers" | "Commercial Cameras";
const topics: Record<GuideCategory, string[]> = {
  "Office Networks": [
    "Planning an office network from the ground up",
    "Structured cabling and patch-panel documentation",
    "Separating business, guest and camera networks",
    "Wi-Fi coverage for a multi-floor workplace",
    "DHCP and IP address planning for offices",
    "Choosing switches and planning a PoE budget",
    "Secure site-to-site connectivity for branches",
    "Network change control and rollback planning",
    "Office network handover checklist",
  ],
  "Business Printers": [
    "Planning a business print fleet",
    "Assigning stable printer IP addresses",
    "Deploying shared print queues",
    "Print drivers and compatibility planning",
    "Secure printing and access permissions",
    "Scanning to approved business destinations",
    "Office printer network discovery",
    "Print queue isolation and diagnosis",
    "Duplex, colour and print policy defaults",
    "Print fleet monitoring and consumable planning",
    "Moving printers between office locations",
    "Business print fleet handover checklist",
  ],
  "Commercial Cameras": [
    "Planning a commercial PoE camera deployment",
    "Camera VLANs and restricted network access",
    "PoE power and uplink capacity for cameras",
    "Recording retention and authorised viewing",
    "Commercial camera deployment handover checklist",
  ],
};
const steps: Record<GuideCategory, string[]> = {
  "Office Networks": [
    "Record the office layout, business-critical applications, current topology and the authorised change owner. Identify which users and locations are affected before changing shared systems.",
    "Capture switch ports, IP ranges, VLAN assignments and access rules. Review configuration through an authorised session; never share passwords in enquiry notes.",
    "Agree a maintenance window, backup current configuration and document a reversible change plan. Test on a controlled segment before extending across the workplace.",
    "Validate connectivity, name resolution and approved application access with a representative user from each affected segment. Record before-and-after results and retain an approved rollback path.",
  ],
  "Business Printers": [
    "Inventory devices, approved business workflows, operating systems and print-server ownership. Determine whether the issue affects one workstation, one queue or the entire fleet.",
    "Document stable IP assignments, queue names, driver versions and permissions. Verify supported capabilities from official documentation without claiming OEM authorisation.",
    "Agree a pilot group, queue naming convention and approved print defaults. Back up existing settings and restrict configuration changes to the agreed devices and accounts.",
    "Validate test printing, duplex and authorised scanning with the business owner. Record drivers, queue mappings and support ownership in the handover.",
  ],
  "Commercial Cameras": [
    "Record the business purpose, camera locations, authorised viewers and recording requirements. Confirm permission for site access, mounting and any surveillance of shared spaces.",
    "Review the camera VLAN, PoE budget, uplink capacity and recorder compatibility. Keep camera administration separate from guest access and avoid public exposure.",
    "Agree a deployment diagram and access controls. Physical mounting, electrical work and cable installation require a competent on-site engineer and appropriate safety checks.",
    "Validate coverage, timestamp accuracy, recording and restricted playback with the authorised owner. Document retention settings and access responsibilities without collecting footage.",
  ],
};
export const guides = Object.entries(topics).flatMap(([category, titles]) =>
  titles.map((title, index) => ({
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    title,
    category: category as GuideCategory,
    minutes: 5 + (index % 4),
    summary:
      category === "Office Networks"
        ? "A practical engineering checklist for a documented, resilient workplace network."
        : category === "Business Printers"
          ? "A controlled approach to reliable, secure business printing and scanning."
          : "Scope, network design and handover checks for commercial camera infrastructure.",
    steps: steps[category as GuideCategory],
  })),
);
export const categories: GuideCategory[] = [
  "Office Networks",
  "Business Printers",
  "Commercial Cameras",
];
