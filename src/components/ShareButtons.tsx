"use client";

import { useEffect, useRef, useState } from "react";

export function ShareButtons({ slug }: { slug: string }) {
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function save() {
    setSaving(true);
    try {
      const card = document.getElementById("result-card")!;
      const { toPng } = await import("html-to-image");
      await document.fonts.ready;
      await Promise.all(Array.from(card.querySelectorAll("img"), img => img.decode()));
      const url = await toPng(card, {
        pixelRatio: 1,
        canvasWidth: 1080,
        canvasHeight: 1920,
        backgroundColor: "#fffaed",
        style: { boxShadow: "none" },
      });
      const link = document.createElement("a");
      link.download = `2027-${slug}.png`;
      link.href = url;
      link.click();
    } catch {
      alert("이미지를 저장하지 못했어요. 다시 시도하거나 화면을 캡처해 주세요.");
    } finally {
      setSaving(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("아래 링크를 복사해 주세요.", location.href);
    }
  }

  async function share() {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title: document.title, url: location.href });
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) await copy();
    }
  }

  return (
    <div className="share">
      <button className="primary col-span-2" disabled={saving} onClick={save}>
        {saving ? "저장 중…" : "이미지로 저장"}
      </button>
      <button className="secondary" onClick={copy} aria-live="polite">{copied ? "복사했어요" : "링크 복사"}</button>
      <button className="secondary" onClick={share}>공유하기</button>
      <a className="back col-span-2" href="/">다시 하기</a>
      <p className="col-span-2">친구 결과랑 비교해 보려면 링크를 보내 보세요.</p>
    </div>
  );
}
