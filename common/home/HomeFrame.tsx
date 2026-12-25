import { Fragment, ReactNode } from "react";
import Link from "next/link";

import { contactData, homeData } from "../pageData";

import { HOME_LANGUAGES, THomeLanguage } from "./languages";
import styles from "./Home.module.css";

// Pieces that never break inside, only between them
export function Nowrap({ pieces }: { pieces: string[] }) {
  return (
    <>
      {pieces.map((piece, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className={styles.nb}>{piece}</span>
        </Fragment>
      ))}
    </>
  );
}

// The bar on top and the small print below, around the homepage and the imprint
export function HomeFrame({
  language,
  hasLanguageSwitch = true,
  children,
}: {
  language: THomeLanguage;
  hasLanguageSwitch?: boolean;
  children: ReactNode;
}) {
  const copy = homeData[language];
  return (
    <div className={styles.root}>
      <div className={styles.bar}>
        <p className={styles.name}>
          <b>Leo Selig</b>
          <span className={styles.role}>
            <Nowrap pieces={copy.role} />
          </span>
        </p>
        <div className={styles.tools}>
          {hasLanguageSwitch &&
            HOME_LANGUAGES.map((entry) => (
              <Link
                key={entry.language}
                className={styles.lang}
                href={entry.path}
                hrefLang={entry.language}
                lang={entry.language}
                aria-label={entry.name}
                aria-current={entry.language === language ? "page" : undefined}
              >
                {entry.short}
              </Link>
            ))}
          <a className={styles.cta} href={`mailto:${contactData.emailAddress}`}>
            {copy.contact}
          </a>
        </div>
      </div>
      {children}
      <p className={styles.foot}>
        <span>Leo Selig</span>
        <Link href="/imprint" hrefLang="de">
          {copy.imprint}
        </Link>
      </p>
    </div>
  );
}
