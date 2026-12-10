import { CalendarDays, Heart, House, Sparkles } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const TABS = [
  { id: "home", label: "Home", icon: House, to: "/" },
  { id: "surprise", label: "Surprise", icon: Sparkles, to: "/surprise" },
  { id: "planner", label: "Planner", icon: CalendarDays, to: "/planner" },
  { id: "more", label: "More", icon: Heart, to: "/more" },
] as const;

function currentTab(pathname: string) {
  if (pathname.startsWith("/surprise")) return "surprise";
  if (pathname.startsWith("/planner")) return "planner";
  if (pathname.startsWith("/more") || pathname.startsWith("/settings")) return "more";
  return "home";
}

export function TabBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = currentTab(pathname);

  return (
    <nav className="dock" aria-label="Primary">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = current === tab.id;
        return (
          <a
            key={tab.id}
            href={tab.to}
            aria-current={active ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              navigate(tab.to);
            }}
          >
            <Icon size={20} strokeWidth={active ? 2.4 : 1.8} aria-hidden />
            {tab.label}
          </a>
        );
      })}
    </nav>
  );
}
