
// STEP 68: NOW DESIGN THE ROUTING FOR THE APPLICATION:
//
// We can define React Router routes in two main ways:
// 1. Using <Routes> and <Route> components.
// 2. Using createBrowserRouter() and RouterProvider.
//
// Here we are using the FIRST APPROACH.

import { Routes, Route } from "react-router-dom";

import Layout from "../Components/layout";
import HomePage from "../Pages/public/HomePage";
import RegisterPage from "../Pages/public/RegisterPage";
import LoginPage from "../Pages/public/LoginPage";
import UnauthorizedPage from "../Pages/public/UnauthorizedPage";

import { PATH_DASHBOARD, PATH_PUBLIC } from "./paths";

import AuthGuard from "../auth/AuthGuard";
import {
  adminAccessRoles,
  allAccessRoles,
  managerAccessRoles,
  ownerAccessRoles
} from "../auth/auth.utils";

import DashboardPage from "../Pages/dashboard/DashboardPage";
import SendMessagePage from "../Pages/dashboard/SendMessagePage";
import AdminPage from "../Pages/dashboard/AdminPage";
import InboxPage from "../Pages/dashboard/InboxPage";
import MyLogsPage from "../Pages/dashboard/MyLogsPage";
import UserPage from "../Pages/dashboard/UserPage";
import ManagerPage from "../Pages/dashboard/ManagerPage";
import UpdateRolePage from "../Pages/dashboard/UpdateRolePage";
import UserManagementPage from "../Pages/dashboard/UserManagementPage";
import AllMessagePage from "../Pages/dashboard/AllMessagesPage";
import SystemLogsPage from "../Pages/dashboard/SystemLogsPage";
import OwnerPage from "../Pages/dashboard/OwnerPage";
import NotFoundPage from "../Pages/public/NotFoundPage";

// STEP 68: DEFINING ROUTES USING BROWSERROUTER, ROUTES AND ROUTE.

const GlobalRouter = () => {
  return (
      <Routes>

        {/* MAIN LAYOUT */}
        <Route element={<Layout />}>

          {/* PUBLIC ROUTES */}
          <Route
            path={PATH_PUBLIC.home}
            element={<HomePage />}
          />

          <Route
            path={PATH_PUBLIC.register}
            element={<RegisterPage />}
          />

          <Route
            path={PATH_PUBLIC.login}
            element={<LoginPage />}
          />

          <Route
            path={PATH_PUBLIC.unauthorized}
            element={<UnauthorizedPage />}
          />

          {/* NORMAL AUTHENTICATED USER ROUTES */}
          <Route element={<AuthGuard roles={allAccessRoles} />}>

            <Route
              path={PATH_DASHBOARD.dashboard}
              element={<DashboardPage />}
            />

            <Route
              path={PATH_DASHBOARD.sendMessage}
              element={<SendMessagePage />}
            />

            <Route
              path={PATH_DASHBOARD.inbox}
              element={<InboxPage />}
            />

            <Route
              path={PATH_DASHBOARD.myLogs}
              element={<MyLogsPage />}
            />

            <Route
              path={PATH_DASHBOARD.user}
              element={<UserPage />}
            />

          </Route>

          {/* MANAGER ROUTES */}
          <Route element={<AuthGuard roles={managerAccessRoles} />}>

            <Route
              path={PATH_DASHBOARD.manager}
              element={<ManagerPage />}
            />

          </Route>

          {/* ADMIN ROUTES */}
          <Route element={<AuthGuard roles={adminAccessRoles} />}>

            <Route
              path={PATH_DASHBOARD.admin}
              element={<AdminPage />}
            />

            <Route
              path={PATH_DASHBOARD.updateRole}
              element={<UpdateRolePage />}
            />

            <Route
              path={PATH_DASHBOARD.userManagement}
              element={<UserManagementPage />}
            />

            <Route
              path={PATH_DASHBOARD.allMessages}
              element={<AllMessagePage />}
            />

            <Route
              path={PATH_DASHBOARD.systemLogs}
              element={<SystemLogsPage />}
            />

          </Route>

          {/* OWNER ROUTES */}
          <Route element={<AuthGuard roles={ownerAccessRoles} />}>

            <Route
              path={PATH_DASHBOARD.owner}
              element={<OwnerPage />}
            />

          </Route>

          {/* NOT FOUND ROUTE */}
          <Route
            path="*"
            element={<NotFoundPage />}
          />

        </Route>

      </Routes>

  );
};

export default GlobalRouter;
