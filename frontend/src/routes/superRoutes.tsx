import { Route } from "react-router-dom";
import { SuperAdminLayout } from "../layouts/SuperAdminLayout";
import { SystemOverviewPage } from "../features/super-admin/system-overview/pages/SystemOverviewPage";
import { UsermanagementPage } from "../features/super-admin/user-management/pages/UsermanagementPage";
import { MessmanagementPage } from "../features/super-admin/mess-management/pages/MessmanagementPage";
import { GlobalanalyticsPage } from "../features/super-admin/global-analytics/pages/GlobalanalyticsPage";
import { SystemsettingsPage } from "../features/super-admin/system-settings/pages/SystemsettingsPage";

export function SuperRoutes() {
  return (
    <Route path="/super" element={<SuperAdminLayout />}>
      <Route index element={<SystemOverviewPage />} />
      <Route path="users" element={<UsermanagementPage />} />
      <Route path="messes" element={<MessmanagementPage />} />
      <Route path="analytics" element={<GlobalanalyticsPage />} />
      <Route path="settings" element={<SystemsettingsPage />} />
    </Route>
  );
}
