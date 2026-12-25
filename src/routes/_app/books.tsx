import { createFileRoute } from "@tanstack/react-router";

import Books from "~/components/page/Books";

export const Route = createFileRoute("/_app/books")({
  component: Books,
});
