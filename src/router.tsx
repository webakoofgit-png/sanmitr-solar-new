import { pageInfo } from "./lib/page-info";
import type { ComponentType } from "react";
import { Navigate, useLocation, useParams, useSearchParams, type RouteObject } from "react-router";
import { AppLayout, NotFoundPage } from "./app";
import {
  AboutPage,
  BlogPage,
  BlogPostPage,
  CalculatorPage,
  ContactPage,
  GalleryPage,
  HomePage,
  ProjectDetailPage,
  ProjectsPage,
  PrivacyPage,
  ServiceDetailPage,
  ServicesPage,
} from "@/components/solar-site";
import { PageMetadata } from "@/lib/seo";

function contentRoute(path: string, Page: ComponentType): RouteObject {
  const { title, description } = pageInfo[path === "*" ? "/404" : path]!;
  return {
    path,
    element: (
      <>
        <PageMetadata title={title} description={description} />
        <Page />
      </>
    ),
  };
}

function DetailRoute({ Page }: { Page: ComponentType<{ slug: string }> }) {
  const { slug = "" } = useParams();
  const { pathname } = useLocation();
  const metadata = pageInfo[pathname.replace(/\/$/, "")];
  if (!metadata)
    return (
      <>
        <PageMetadata {...pageInfo["/404"]!} />
        <NotFoundPage />
      </>
    );
  const { title, description } = metadata;

  return (
    <>
      <PageMetadata title={title} description={description} />
      <Page slug={slug} />
    </>
  );
}

function ContactRoute() {
  const [search] = useSearchParams();
  const { state } = useLocation();
  return (
    <ContactPage
      service={state?.service ?? search.get("service") ?? undefined}
      bill={state?.bill}
      estimate={state?.estimate}
    />
  );
}

function ServiceAlias() {
  const { slug } = useParams();
  return <Navigate replace to={"/solutions/" + encodeURIComponent(slug ?? "")} />;
}

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      contentRoute("/", HomePage),
      contentRoute("/about", AboutPage),
      contentRoute("/services", ServicesPage),
      { path: "/services/:slug", element: <ServiceAlias /> },
      { path: "/solutions/:slug", element: <DetailRoute Page={ServiceDetailPage} /> },
      contentRoute("/projects", ProjectsPage),
      { path: "/projects/:slug", element: <DetailRoute Page={ProjectDetailPage} /> },
      contentRoute("/gallery", GalleryPage),
      contentRoute("/blog", BlogPage),
      { path: "/blog/:slug", element: <DetailRoute Page={BlogPostPage} /> },
      contentRoute("/calculator", CalculatorPage),
      contentRoute("/contact", ContactRoute),
      contentRoute("/privacy", PrivacyPage),
      contentRoute("*", NotFoundPage),
    ],
  },
];
