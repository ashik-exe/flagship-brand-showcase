import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/Landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gambit — Hire the people who matter" },
      { name: "description", content: "Source, evaluate and hire great people faster with Gambit." },
    ],
  }),
  component: Landing,
});
