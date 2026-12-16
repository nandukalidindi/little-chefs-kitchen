import { useEffect } from "react";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { TabBar } from "./components/TabBar";
import { UpdateToast } from "./components/UpdateToast";
import { useOnline } from "./lib/useOnline";
import { CookPage } from "./pages/CookPage";
import { HomePage } from "./pages/HomePage";
import { MorePage } from "./pages/MorePage";
import { PlannerPage } from "./pages/PlannerPage";
import { RecipePage } from "./pages/RecipePage";
import { SettingsPage } from "./pages/SettingsPage";
import { SurprisePage } from "./pages/SurprisePage";
import { FiltersProvider } from "./state/Filters";
import { KitchenProvider } from "./state/Kitchen";

function basename() {
  const base = import.meta.env.BASE_URL || "/";
  if (base === "/") return undefined;
  return base.replace(/\/$/, "");
}

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Shell() {
  const { pathname } = useLocation();
  const online = useOnline();
  const cook = pathname.endsWith("/cook");
  return (
    <div className="frame">
      <ScrollReset />
      {!online && !cook ? <p className="offline">You're offline. Recipes and photos still open.</p> : null}
      <div className={cook ? undefined : "pb-dock"}>
        <Outlet />
      </div>
      {cook ? null : <TabBar />}
      <UpdateToast />
    </div>
  );
}

export default function App() {
  return (
    <KitchenProvider>
      <FiltersProvider>
        <BrowserRouter basename={basename()}>
          <Routes>
            <Route element={<Shell />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/surprise" element={<SurprisePage />} />
              <Route path="/planner" element={<PlannerPage />} />
              <Route path="/more" element={<MorePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/recipe/:id" element={<RecipePage />} />
              <Route path="/recipe/:id/cook" element={<CookPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FiltersProvider>
    </KitchenProvider>
  );
}
