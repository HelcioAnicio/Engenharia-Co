import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getServiceBySlug } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const service = getServiceBySlug("consultoria-e-laudos")!;

export const metadata: Metadata = buildMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: "/areas-de-atuacao/consultoria-e-laudos",
});

export default function ConsultoriaLaudosPage() {
  return <ServicePageTemplate service={service} />;
}
