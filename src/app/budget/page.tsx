import type { Metadata } from "next";
import BudgetTool from "@/components/BudgetTool";
import { SITE_URL } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Budget Tool",
  description:
    "Interactive wedding budget calculator — split your $5,000 to $50,000 wedding budget across venue, catering, photo & video, attire, flowers, and buffer.",
  alternates: {
    canonical: `${SITE_URL}/budget`,
  },
};

export default function BudgetPage() {
  return <BudgetTool />;
}
