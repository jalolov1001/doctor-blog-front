import "server-only";
import { cookies } from "next/headers";
import { COOKIE_NAME, DEFAULT_LANG, isLang, type Lang } from "./dictionary";

export async function getLang(): Promise<Lang> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  return isLang(value) ? value : DEFAULT_LANG;
}
