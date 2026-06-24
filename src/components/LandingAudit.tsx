"use client";

import { useEffect, useState } from "react";

type AuditStatus = "ok" | "warn";

type AuditItem = {
  label: string;
  status: AuditStatus;
  detail: string;
};

const brokenIconTokens = [
  "warning",
  "check_circle",
  "auto_awesome",
  "expand_more",
  "search_insights",
  "account_balance_wallet",
  "headset_mic",
  "flight_takeoff",
];

function isAuditEnabled() {
  if (typeof window === "undefined") {
    return false;
  }

  const params = new URLSearchParams(window.location.search);
  return params.get("modo") === "testes" || params.get("audit") === "1" || params.get("test") === "1";
}

export default function LandingAudit() {
  const [enabled, setEnabled] = useState(false);
  const [items, setItems] = useState<AuditItem[]>([]);

  useEffect(() => {
    if (!isAuditEnabled()) {
      return;
    }

    const runAudit = () => {
      const bodyText = document.body.innerText;
      const visibleIconTokens = brokenIconTokens.filter((token) =>
        new RegExp(`(^|\\s)${token}(\\s|$)`).test(bodyText),
      );

      const images = Array.from(document.images);
      const failedImages = images.filter((image) => image.complete && image.naturalWidth === 0);
      const pendingImages = images.filter((image) => !image.complete);
      const hasHorizontalOverflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      const placeholderLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href="#"]'));
      const ctas = Array.from(document.querySelectorAll("button, a")).filter(
        (element) => element.textContent?.trim() || element.getAttribute("aria-label"),
      );

      setItems([
        {
          label: "Icones",
          status: visibleIconTokens.length === 0 ? "ok" : "warn",
          detail:
            visibleIconTokens.length === 0
              ? "Nenhum token de icone aparece como texto."
              : `Tokens visiveis: ${visibleIconTokens.join(", ")}.`,
        },
        {
          label: "Imagens",
          status: failedImages.length === 0 && pendingImages.length === 0 ? "ok" : "warn",
          detail:
            failedImages.length === 0 && pendingImages.length === 0
              ? `${images.length} imagens carregadas.`
              : `${failedImages.length} falharam, ${pendingImages.length} ainda carregando.`,
        },
        {
          label: "Layout",
          status: hasHorizontalOverflow ? "warn" : "ok",
          detail: hasHorizontalOverflow ? "Existe overflow horizontal na viewport atual." : "Sem overflow horizontal.",
        },
        {
          label: "Links",
          status: placeholderLinks.length === 0 ? "ok" : "warn",
          detail:
            placeholderLinks.length === 0
              ? "Nenhum link temporario com href=\"#\"."
              : `${placeholderLinks.length} links ainda usam href="#".`,
        },
        {
          label: "CTAs",
          status: ctas.length > 0 ? "ok" : "warn",
          detail: ctas.length > 0 ? `${ctas.length} acoes clicaveis com texto.` : "Nenhuma acao clicavel encontrada.",
        },
      ]);
    };

    const frame = window.requestAnimationFrame(() => {
      setEnabled(true);
      runAudit();
    });
    const timer = window.setTimeout(runAudit, 1500);
    window.addEventListener("resize", runAudit);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("resize", runAudit);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <aside className="fixed bottom-4 right-4 z-[60] w-[min(360px,calc(100vw-32px))] rounded-lg border border-outline-variant bg-white shadow-2xl">
      <div className="border-b border-outline-variant px-4 py-3">
        <p className="font-bold text-primary">Modo de testes</p>
        <p className="text-xs text-on-surface-variant">Auditoria rapida da landing nesta viewport.</p>
      </div>
      <div className="max-h-[50vh] overflow-auto p-3">
        {items.map((item) => (
          <div key={item.label} className="flex gap-3 rounded-lg px-2 py-2">
            <span
              className={`mt-1 h-2.5 w-2.5 rounded-full ${
                item.status === "ok" ? "bg-green-600" : "bg-rumo-accent-coral"
              }`}
            />
            <div>
              <p className="text-sm font-bold text-primary">{item.label}</p>
              <p className="text-xs text-on-surface-variant">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
