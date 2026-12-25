import { createFileRoute } from "@tanstack/react-router";

import Articles from "~/components/page/Articles";

export const Route = createFileRoute("/_app/articles")({
  component: Articles,
});
