import type { Metadata } from "next";
import LoginPage from "@/screens/LoginPage";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to Neighbourhood Voice for protected platform workflows.",
};

export default function LoginRoute() {
  return <LoginPage />;
}
