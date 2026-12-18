import { OG_SIZE, ogImage } from "@/lib/og";
import { projectParams } from "@/lib/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export function generateStaticParams() { return projectParams(); }
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  return ogImage("tr", (await params).id);
}
