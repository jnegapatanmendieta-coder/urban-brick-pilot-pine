import { createFileRoute } from "@tanstack/react-router";
import { RoboxioApp } from "@/components/roboxio-app";

export const Route = createFileRoute("/")({
  component: RoboxioApp,
});
