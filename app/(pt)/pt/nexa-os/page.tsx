import NexaOsPage from "@/components/pages/NexaOsPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("pt", "/nexa-os/", "Nexa OS · Prévia do sistema", "Explore o Nexa OS: radar de clientes com as dores de cada negócio segundo as avaliações do Google, concorrência, Instagram e números.");

export default function Page() {
  return <NexaOsPage />;
}
