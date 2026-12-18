import type { Metadata } from "next";
import ProjectPage from "@/components/ProjectPage";
import { projectMetadata, projectParams } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = projectParams;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata("en", (await params).id);
}
export default async function Page({ params }: Props) {
  return <ProjectPage lang="en" id={(await params).id} />;
}
