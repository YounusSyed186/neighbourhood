import type { Metadata } from "next";
import BlogsPage from "@/screens/BlogsPage";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Long reads, shortlists and features about the people, places and small obsessions of Sydney's neighbourhoods.",
};

export default function BlogsRoute() {
  return <BlogsPage />;
}
