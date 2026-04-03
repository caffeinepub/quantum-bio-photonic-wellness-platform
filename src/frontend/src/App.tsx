import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import NewSession from "./pages/NewSession";
import PatientDetail from "./pages/PatientDetail";
import Patients from "./pages/Patients";
import Profile from "./pages/Profile";
import ReferenceLibrary from "./pages/ReferenceLibrary";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000 } },
});

const rootRoute = createRootRoute({ component: () => <Outlet /> });

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "_layout",
  component: Layout,
});

const dashboardRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: Dashboard,
});

const patientsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/patients",
  component: Patients,
});

const patientDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/patients/$patientId",
  component: PatientDetail,
});

const newSessionRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/sessions/new",
  validateSearch: (search: Record<string, unknown>) => ({
    patientId: (search.patientId as string) ?? "",
  }),
  component: NewSession,
});

const referenceRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/reference",
  component: ReferenceLibrary,
});

const profileRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/profile",
  component: Profile,
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    dashboardRoute,
    patientsRoute,
    patientDetailRoute,
    newSessionRoute,
    referenceRoute,
    profileRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
