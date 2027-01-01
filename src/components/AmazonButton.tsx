"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonAffiliateUrl,
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonLinkInput,
  type AmazonRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

interface AmazonButtonProps extends AmazonLinkInput {
  label?: string;
  className?: string;
  liveUrl?: string | null;
  livePrice?: string | null;
  isLiveES?: boolean;
  articleSlug?: string;
  articleTitle?: string;
  category?: string;
}

function trackAmazonOutboundClick(payload: {
  target_url: string;
  article_slug?: string;
  article_title?: string;
  category?: string;
}) {
  if (typeof window === "undefined") return;
  try {
    const visitorId = window.localStorage.getItem("mimalabar_visitor_id") || "site-visitor";
    const sessionId = window.localStorage.getItem("mimalabar_chat_session_id") || undefined;
    const body = JSON.stringify({
      action: "track_click",
      visitor_id: visitorId,
      session_id: sessionId,
      article_slug: payload.article_slug,
      article_title: payload.article_title,
      category: payload.category || "amazon",
      target_url: payload.target_url,
      page_url: window.location.href,
    });
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon(CHAT_ENDPOINT, new Blob([body], { type: "application/json" }));
    } else {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // ignore analytics errors
  }
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label = "Ver en Amazon",
  className = "",
  liveUrl,
  livePrice,
  isLiveES = false,
  articleSlug,
  articleTitle,
  category = "amazon",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const showLive = region === "ES" && isLiveES;
  const href =
    showLive && liveUrl
      ? liveUrl
      : buildAmazonAffiliateUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeTag = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      onClick={() =>
        trackAmazonOutboundClick({
          target_url: href,
          article_slug: articleSlug,
          article_title: articleTitle || queryES,
          category,
        })
      }
      className={
        className ||
        "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#c8101a] px-6 py-2.5 text-sm font-black tracking-tight text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#a90c15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8101a] focus-visible:ring-offset-2"
      }
    >
      <span>{label}</span>
      {showLive && livePrice ? (
        <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[11px] font-bold">
          {livePrice}
        </span>
      ) : (
        <span className="rounded-full bg-black/20 px-2 py-0.5 text-[11px] font-semibold">
          {storeTag}
        </span>
      )}
    </a>
  );
}
