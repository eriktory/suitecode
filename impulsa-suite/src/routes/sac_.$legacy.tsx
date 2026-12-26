import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/sac_/$legacy")({
  beforeLoad: ({ params }) => {
    if (params.legacy === "index.php")
      throw redirect({ to: "/sac", hash: "contacto", statusCode: 301 });
    if (params.legacy === "producto.php")
      throw redirect({ to: "/sac/producto", statusCode: 301 });
    throw notFound();
  },
});
