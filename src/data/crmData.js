 import {
  Users,
  UserPlus,
  BadgeCheck,
  UserX,
  UserCheck,
  CalendarClock,
  FileText,
  IndianRupee,
} from "lucide-react";

// KPI cards data for the dashboard
export const kpiCards = [
  {
    title: "Total Leads",
    value: 248,
    icon: Users,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  {
    title: "New Leads",
    value: 36,
    icon: UserPlus,
    bg: "bg-green-100",
    color: "text-green-600",
  },
  {
    title: "Qualified",
    value: 82,
    icon: BadgeCheck,
    bg: "bg-emerald-100",
    color: "text-emerald-600",
  },
  {
    title: "Lost Leads",
    value: 18,
    icon: UserX,
    bg: "bg-red-100",
    color: "text-red-600",
  },
  {
    title: "Customers",
    value: 96,
    icon: UserCheck,
    bg: "bg-purple-100",
    color: "text-purple-600",
  },
  {
    title: "Today's Follow-ups",
    value: 14,
    icon: CalendarClock,
    bg: "bg-yellow-100",
    color: "text-yellow-600",
  },
  {
    title: "Pending Quotes",
    value: 22,
    icon: FileText,
    bg: "bg-orange-100",
    color: "text-orange-600",
  },
  {
    title: "Revenue",
    value: "₹2.8 Cr",
    icon: IndianRupee,
    bg: "bg-pink-100",
    color: "text-pink-600",
  },
];

// Lead sources data for the pie chart
export const leadSources = [
  {
    source: "Website",
    leads: 85,
    color: "bg-blue-500",
  },
  {
    source: "Facebook",
    leads: 42,
    color: "bg-indigo-500",
  },
  {
    source: "LinkedIn",
    leads: 36,
    color: "bg-sky-500",
  },
  {
    source: "IndiaMART",
    leads: 28,
    color: "bg-orange-500",
  },
  {
    source: "TradeIndia",
    leads: 18,
    color: "bg-yellow-500",
  },
  {
    source: "Referral",
    leads: 24,
    color: "bg-green-500",
  },
  {
    source: "Email Campaign",
    leads: 14,
    color: "bg-purple-500",
  },
];

// Revenue data for the last 6 months
export const revenueData = [
  { month: "Jan", revenue: 18 },
  { month: "Feb", revenue: 22 },
  { month: "Mar", revenue: 28 },
  { month: "Apr", revenue: 25 },
  { month: "May", revenue: 35 },
  { month: "Jun", revenue: 42 },
];


// Recent leads data for the table
export const recentLeads = [
  {
    id: "LD001",
    company: "Tata Motors",
    contact: "Rahul Sharma",
    source: "Website",
    priority: "High",
    assigned: "Amit",
    status: "Qualified",
  },
  {
    id: "LD002",
    company: "Mahindra",
    contact: "Priya Singh",
    source: "LinkedIn",
    priority: "Medium",
    assigned: "Neha",
    status: "Follow-up",
  },
  {
    id: "LD003",
    company: "Bosch",
    contact: "Karan Patel",
    source: "Referral",
    priority: "High",
    assigned: "Raj",
    status: "New",
  },
  {
    id: "LD004",
    company: "Reliance",
    contact: "Ankit Mehta",
    source: "IndiaMART",
    priority: "Low",
    assigned: "Suresh",
    status: "Quotation",
  },
  {
    id: "LD005",
    company: "Ashok Leyland",
    contact: "Vikas Kumar",
    source: "Facebook",
    priority: "Medium",
    assigned: "Sneha",
    status: "Negotiation",
  },
];

// Follow-ups data for the table
export const followups = [
  {
    id: 1,
    company: "Tata Motors",
    person: "Rahul Sharma",
    type: "Call",
    time: "09:30 AM",
    status: "Pending",
  },
  {
    id: 2,
    company: "Mahindra",
    person: "Priya Singh",
    type: "Meeting",
    time: "11:00 AM",
    status: "Completed",
  },
  {
    id: 3,
    company: "Bosch",
    person: "Karan Patel",
    type: "Video Call",
    time: "02:00 PM",
    status: "Upcoming",
  },
  {
    id: 4,
    company: "Reliance",
    person: "Ankit Mehta",
    type: "WhatsApp",
    time: "04:30 PM",
    status: "Pending",
  },
];

// Opportunities data for the table
export const opportunities = [
  {
    id: 1,
    company: "Tata Motors",
    value: "₹25 L",
    stage: "New",
    probability: "20%",
  },
  {
    id: 2,
    company: "Mahindra",
    value: "₹48 L",
    stage: "Qualified",
    probability: "60%",
  },
  {
    id: 3,
    company: "Bosch",
    value: "₹12 L",
    stage: "Quotation",
    probability: "75%",
  },
  {
    id: 4,
    company: "Reliance",
    value: "₹68 L",
    stage: "Negotiation",
    probability: "90%",
  },
  {
    id: 5,
    company: "Ashok Leyland",
    value: "₹35 L",
    stage: "Won",
    probability: "100%",
  },
];

// AI Insights data for the dashboard
export const aiInsights = [
  {
    title: "Lead Score",
    description: "Tata Motors has a 92% conversion probability.",
    type: "success",
  },
  {
    title: "Sales Forecast",
    description: "Expected revenue this month: ₹3.8 Cr.",
    type: "info",
  },
  {
    title: "Follow-up Reminder",
    description: "5 high-priority leads require follow-up today.",
    type: "warning",
  },
  {
    title: "AI Recommendation",
    description: "Send quotation to Bosch within 24 hours.",
    type: "primary",
  },
];

// Notifications data for the dashboard
export const notifications = [
  {
    title: "New Lead Assigned",
    message: "Tata Motors lead assigned to Rahul Sharma.",
    time: "5 mins ago",
    type: "lead",
  },
  {
    title: "Quotation Approved",
    message: "Quotation #QT-1045 approved by Sales Manager.",
    time: "20 mins ago",
    type: "quotation",
  },
  {
    title: "Follow-up Reminder",
    message: "Bosch Industries follow-up scheduled at 4:00 PM.",
    time: "1 hour ago",
    type: "followup",
  },
  {
    title: "Project Created",
    message: "Project 'EV Chassis Design' created successfully.",
    time: "2 hours ago",
    type: "project",
  },
];

// Recent activities data for the dashboard
export const recentActivities = [
  {
    activity: "Lead Created",
    user: "Rahul Sharma",
    company: "Tata Motors",
    time: "10 mins ago",
    status: "Completed",
  },
  {
    activity: "Quotation Sent",
    user: "Priya Singh",
    company: "Bosch India",
    time: "35 mins ago",
    status: "Completed",
  },
  {
    activity: "Meeting Scheduled",
    user: "Amit Patel",
    company: "Reliance Industries",
    time: "1 hour ago",
    status: "Upcoming",
  },
  {
    activity: "Follow-up Call",
    user: "Neha Joshi",
    company: "Ashok Leyland",
    time: "2 hours ago",
    status: "Pending",
  },
  {
    activity: "Project Handover",
    user: "Rohan Verma",
    company: "Mahindra",
    time: "Yesterday",
    status: "Completed",
  },
];