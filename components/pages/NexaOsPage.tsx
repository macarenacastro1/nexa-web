"use client";
import ScrollRefresh from "@/components/ScrollRefresh";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import NexaOsTour from "@/components/nexa-os/NexaOsTour";

/** /nexa-os: vista previa navegable de Nexa OS (datos de ejemplo). */
export default function NexaOsPage() {
  return (
    <>
      <ScrollRefresh />
      <Nav />
      <main id="main">
        <NexaOsTour />
      </main>
      <Footer />
    </>
  );
}
