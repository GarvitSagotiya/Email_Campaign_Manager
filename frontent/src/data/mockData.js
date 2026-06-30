export const mockStats = {
  totalSent: 124500,
  avgOpenRate: "24.8%",
  avgClickRate: "4.2%",
  activeSubscribers: 8940
};

export const mockCampaigns = [
  {
    id: "camp_1",
    name: "Q3 Product Update",
    status: "Sent",
    sentDate: "2026-05-10",
    openRate: "28.5%",
    recipients: 12500
  },
  {
    id: "camp_2",
    name: "Welcome Series - Week 1",
    status: "Active",
    sentDate: "Ongoing",
    openRate: "45.2%",
    recipients: 840
  },
  {
    id: "camp_3",
    name: "Summer Flash Sale",
    status: "Draft",
    sentDate: "-",
    openRate: "-",
    recipients: 45000
  },
  {
    id: "camp_4",
    name: "Inactive User Re-engagement",
    status: "Scheduled",
    sentDate: "2026-05-18",
    openRate: "-",
    recipients: 3200
  }
];


export const mockTemplates = [
  { id: "tpl_1", name: "Standard Newsletter", type: "Drag & Drop", lastEdited: "2 days ago" },
  { id: "tpl_2", name: "Welcome Series - Email 1", type: "HTML", lastEdited: "1 week ago" },
  { id: "tpl_3", name: "Flash Sale Promo", type: "Drag & Drop", lastEdited: "4 hours ago" }
];

export const mockAudiences = [
  { id: "aud_1", name: "All Active Subscribers", count: 8940 },
  { id: "aud_2", name: "Inactive Users (30+ days)", count: 3200 },
  { id: "aud_3", name: "VIP Customers (High LTV)", count: 850 }
];