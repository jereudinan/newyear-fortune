"use client";

import { useSearchParams } from "next/navigation";
import { isZodiac } from "@/data/zodiac";

export function CardZodiac() {
  const z = useSearchParams().get("z");
  return isZodiac(z) ? <>2027 정미년 · {z}띠</> : null;
}
