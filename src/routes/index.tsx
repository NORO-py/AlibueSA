import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ALIBUE — Gestión Avícola" },
      { name: "description", content: "Sistema profesional de gestión de producción avícola para ALIBUE." },
      { property: "og:title", content: "ALIBUE — Gestión Avícola" },
      { property: "og:description", content: "Sistema profesional de gestión de producción avícola para ALIBUE." },
    ],
    links: [{ rel: "canonical", href: "/alibue/" }],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    // El sistema vive como app estática modular en /public/alibue/ para que
    // pueda publicarse tal cual en GitHub Pages.
    window.location.replace("/alibue/index.html");
  }, []);
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f4f1ea", fontFamily: "Helvetica Neue, Segoe UI, Arial, sans-serif", color: "#1f3a2e" }}>
      <div style={{ textAlign: "center" }}>
        <h1 style={{ letterSpacing: "0.08em" }}>ALIBUE</h1>
        <p>Abriendo el sistema… <a href="/alibue/index.html">Ingresar</a></p>
      </div>
    </div>
  );
}
