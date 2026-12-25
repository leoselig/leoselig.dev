import { Metadata } from "next";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkBreaksPlugin from "remark-breaks";

import { HomeFrame } from "../../../common/home/HomeFrame";
import { imprintData } from "../../../common/pageData";
import styles from "../../../common/home/Home.module.css";

// The legal notice German law asks for. It exists only in German, so the bar has no language switch

export default function ImprintPage() {
  return (
    <HomeFrame language="de" hasLanguageSwitch={false}>
      <div className={styles.route}>
        <main className={styles.legal}>
          <h1 className={styles.stop}>Impressum</h1>
          <ReactMarkdown
            remarkPlugins={[remarkBreaksPlugin]}
            urlTransform={keepPhoneLinks}
          >
            {imprintData.content}
          </ReactMarkdown>
        </main>
      </div>
    </HomeFrame>
  );
}

// Each line of the address is a line of its own (remark-breaks), and
// react-markdown drops tel: links unless told to keep them
function keepPhoneLinks(url: string) {
  return url.startsWith("tel:") ? url : defaultUrlTransform(url);
}

export const metadata: Metadata = {
  title: "Impressum | Leo Selig",
  alternates: { canonical: "/imprint" },
};
