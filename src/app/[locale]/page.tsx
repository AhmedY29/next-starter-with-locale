import SwitcherLangComponent from "@/components/SwitcherLang";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

export default async function Home() {
  const t = await getTranslations("homePage");
  return (
    <>
      <h1>{t("title")}</h1>
      <br />
      <SwitcherLangComponent />
    </>
  );
}
