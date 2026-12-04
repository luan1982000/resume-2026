import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { BuyMeCoffee } from "@/components";

export const metadata: Metadata = buildPageMetadata({
  title: "Buy Me a Coffee",
  description:
    "Support Nguyen Van Luan's independent engineering projects, YouTube content, and free AI learning tools like Luyện Viết Cùng AI via MoMo or VietQR.",
  path: "/donate",
});

export default function DonatePage() {
  return <BuyMeCoffee />;
}
