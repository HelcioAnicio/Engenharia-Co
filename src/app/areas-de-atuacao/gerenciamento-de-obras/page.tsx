import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getServiceBySlug } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const service = getServiceBySlug("gerenciamento-de-obras")!;

export const metadata: Metadata = buildMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: "/areas-de-atuacao/gerenciamento-de-obras",
});

export default function GerenciamentoObrasPage() {
  return <ServicePageTemplate service={service} />;
}
