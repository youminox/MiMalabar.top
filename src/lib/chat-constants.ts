export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mimalabar-chat";

export const OPEN_CHAT_EVENT = "mimalabar-open-chat";
export const SELECTOR_PRESET_EVENT = "mimalabar-selector-preset";

export function openChatWithPrompt(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToSelector(preset?: { discipline?: string; level?: string }) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(SELECTOR_PRESET_EVENT, { detail: preset }));
  }
  const el = document.getElementById("selector");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/selector-de-malabares/";
  }
}
