import NexaOsPage from "@/components/pages/NexaOsPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("es", "/nexa-os/", "Nexa OS · Vista previa del sistema", "Recorré Nexa OS: radar de clientes con los dolores de cada negocio según sus opiniones de Google, competencia, Instagram y números.");

export default function Page() {
  return <NexaOsPage />;
}
