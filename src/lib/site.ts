export const temporaryEmail = "enquiries@easyitsetup.example";
export const disclaimer =
  "Easy IT Setup is an independent B2B service provider. We are not affiliated with, endorsed by, or an authorised service centre for HP, Canon, Epson, Brother, Cisco, Ubiquiti, Hikvision, Dahua, Microsoft, or any OEM brand. All trademarks belong to their respective owners.";
export const regionScope = {
  India: "On-site engineering across business hubs, with remote review and configuration.",
  "United States":
    "Remote review, architecture and guided configuration, delivered by our India engineering team. Future vetted local field coordination is subject to availability and a separate agreed scope.",
};
export function modesForRegion(region: string) {
  return region === "India"
    ? ["Remote", "India On-Site Visit"]
    : ["Remote", "US Remote + Field Partner"];
}
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Easy IT Setup` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Easy IT Setup` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
