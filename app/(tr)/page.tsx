import HomePage from "@/components/HomePage";
import { homeMetadata } from "@/lib/site";

export const metadata = homeMetadata("tr");
export default function Page() {
  return <HomePage lang="tr" />;
}
