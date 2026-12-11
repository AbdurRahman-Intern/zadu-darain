import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "@/components/layout/RootLayout";
import { RouteFallback } from "@/components/layout/RouteFallback";

/*
 * Every page is lazy-loaded, so visitors only download the code for the
 * pages they open. `lazy` returns the page as `Component`.
 */
const page =
  (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
    Component: (await load()).default,
  });

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayout />,
      hydrateFallbackElement: <RouteFallback />,
      children: [
        { index: true, lazy: page(() => import("@/pages/HomePage")) },
        { path: "courses", lazy: page(() => import("@/pages/CoursesPage")) },
        {
          path: "courses/:slug",
          lazy: page(() => import("@/pages/CourseDetailPage")),
        },
        { path: "about", lazy: page(() => import("@/pages/AboutPage")) },
        {
          path: "teaching-method",
          lazy: page(() => import("@/pages/TeachingMethodPage")),
        },
        { path: "teachers", lazy: page(() => import("@/pages/TeachersPage")) },
        {
          path: "teachers/:slug",
          lazy: page(() => import("@/pages/TeacherProfilePage")),
        },
        { path: "pricing", lazy: page(() => import("@/pages/PricingPage")) },
        { path: "programs", lazy: page(() => import("@/pages/ProgramsPage")) },
        { path: "faq", lazy: page(() => import("@/pages/FaqPage")) },
        { path: "contact", lazy: page(() => import("@/pages/ContactPage")) },
        { path: "*", lazy: page(() => import("@/pages/NotFoundPage")) },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL.replace(/\/$/, ""),
  },
);
