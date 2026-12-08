"use client";

import momoQr from "@/assest/image/jpg/momo-qr.jpg";
import tcbQr from "@/assest/image/jpg/tcb-qr.jpg";
import Image from "next/image";
import { Title } from "../title";

const CHANNELS = [
  {
    id: "momo",
    badge: "M",
    badgeBg: "#a50064",
    badgeText: "#ffffff",
    name: "MoMo Wallet",
    subtitle: "Instant QR transfer via MoMo app",
    qr: momoQr,
    alt: "MoMo QR Code for Nguyen Van Luan",
  },
  {
    id: "tcb",
    badge: "TCB",
    badgeBg: "#dc2626",
    badgeText: "#ffffff",
    name: "Techcombank",
    subtitle: "VietQR / Napas 24/7 bank transfer",
    qr: tcbQr,
    alt: "Techcombank QR Code for Nguyen Van Luan",
  },
];

export const BuyMeCoffee = () => {
  return (
    <div className="sc-wrap pb-24">
      <Title
        eyebrow="Support My Independent Work"
        subtitle="If my open-source notes, YouTube videos, or tools like Luyện Viết Cùng AI helped you, a coffee keeps late-night shipping going."
      >
        Buy me a coffee
      </Title>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {CHANNELS.map((channel, idx) => (
          <article
            key={channel.id}
            className="surface-panel-elevated cyber-chamfer p-7 sm:p-9 flex flex-col items-center text-center reveal-up"
            style={{
              ["--delay" as string]: `${160 + idx * 100}ms`,
              borderLeft: "3px solid var(--sc-accent)",
            }}
          >
            <div
              className="w-14 h-14 cyber-chamfer-sm flex items-center justify-center font-bold text-base tracking-widest mb-5"
              style={{
                backgroundColor: channel.badgeBg,
                color: channel.badgeText,
                fontFamily: "var(--sc-font-mono)",
              }}
            >
              {channel.badge}
            </div>

            <h2
              className="text-2xl font-bold uppercase m-0"
              style={{
                fontFamily: "var(--sc-font-display)",
                letterSpacing: "0.02em",
                color: "var(--sc-ink)",
              }}
            >
              {channel.name}
            </h2>

            <p
              className="text-sm mt-2 mb-7"
              style={{ color: "var(--sc-ink-soft)" }}
            >
              {channel.subtitle}
            </p>

            {/* White quiet-zone frame guarantees instant camera QR scan in both dark & light modes */}
            <div
              className="w-full max-w-[260px] aspect-square bg-white p-3"
              style={{
                border: "2px solid var(--sc-cyber-cyan)",
                boxShadow: "4px 4px 0 0 rgba(0, 240, 255, 0.22)",
              }}
            >
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={channel.qr}
                  alt={channel.alt}
                  fill
                  placeholder="blur"
                  sizes="260px"
                  className="object-contain"
                />
              </div>
            </div>

            <span
              className="mt-5 text-xs uppercase tracking-widest"
              style={{
                fontFamily: "var(--sc-font-mono)",
                color: "var(--sc-ink-soft)",
              }}
            >
              Scan to support
            </span>
          </article>
        ))}
      </div>
    </div>
  );
};
