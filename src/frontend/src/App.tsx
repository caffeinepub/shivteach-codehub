import { Skeleton } from "@/components/ui/skeleton";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import NotFound from "./pages/NotFound";

// Lazy-loaded pages
const ProblemsPage = lazy(() => import("./pages/ProblemsPage"));
const ProblemDetailPage = lazy(() => import("./pages/ProblemDetailPage"));
const BlogsPage = lazy(() => import("./pages/BlogsPage"));
const BlogDetailPage = lazy(() => import("./pages/BlogDetailPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const AuthorPage = lazy(() => import("./pages/AuthorPage"));

const skeletonIds = ["sk-a", "sk-b", "sk-c", "sk-d"];

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {skeletonIds.map((id) => (
          <Skeleton key={id} className="h-24 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}

function SuspensePage({ Page }: { Page: React.ComponentType }) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Page />
    </Suspense>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      storageKey="shivteach-theme"
    >
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </Layout>
    </ThemeProvider>
  ),
  notFoundComponent: () => <NotFound />,
});

// Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/problems" });
  },
});

const problemsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/problems",
  component: () => <SuspensePage Page={ProblemsPage} />,
});

const problemDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/problems/$id",
  component: () => <SuspensePage Page={ProblemDetailPage} />,
});

const blogsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blogs",
  component: () => <SuspensePage Page={BlogsPage} />,
});

const blogDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blogs/$id",
  component: () => <SuspensePage Page={BlogDetailPage} />,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => <SuspensePage Page={ProfilePage} />,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => <SuspensePage Page={AdminPage} />,
});

const authorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/author",
  component: () => <SuspensePage Page={AuthorPage} />,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  problemsRoute,
  problemDetailRoute,
  blogsRoute,
  blogDetailRoute,
  profileRoute,
  adminRoute,
  authorRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
