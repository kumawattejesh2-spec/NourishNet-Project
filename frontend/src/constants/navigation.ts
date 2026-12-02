import {
  LayoutDashboard,
  Utensils,
  MessageSquareHeart,
  CloudSun,
  Trash2,
  Sparkles,
  Boxes,
  FileBarChart2,
  Settings,
  Users,
  Building2,
  BarChart3,
  Shield
} from "lucide-react";

export const roleNavigation = {
  mess_admin: [
    { label: "Dashboard Overview", to: "/admin", icon: LayoutDashboard },
    { label: "Menu Management", to: "/admin/menu", icon: Utensils },
    { label: "Feedback Intelligence", to: "/admin/feedback", icon: MessageSquareHeart },
    { label: "Weather Intelligence", to: "/admin/weather", icon: CloudSun },
    { label: "Food Waste", to: "/admin/wastage", icon: Trash2 },
    { label: "AI Recommendations", to: "/admin/recommendations", icon: Sparkles },
    { label: "Inventory", to: "/admin/inventory", icon: Boxes },
    { label: "Reports & Analytics", to: "/admin/reports", icon: FileBarChart2 },
    { label: "Mess Settings", to: "/admin/settings", icon: Settings }
  ],
  super_admin: [
    { label: "System Overview", to: "/super", icon: Shield },
    { label: "User Management", to: "/super/users", icon: Users },
    { label: "Mess Facilities", to: "/super/messes", icon: Building2 },
    { label: "Global Analytics", to: "/super/analytics", icon: BarChart3 },
    { label: "System Settings", to: "/super/settings", icon: Settings }
  ],
  student: [
    { label: "Student Home", to: "/student", icon: LayoutDashboard },
    { label: "Today's Menu", to: "/student/menu", icon: Utensils },
    { label: "Weekly Menu", to: "/student/weekly-menu", icon: FileBarChart2 },
    { label: "Rate & Feedback", to: "/student/feedback", icon: MessageSquareHeart }
  ]
};
