import classNames from "classnames";

import { contactData, homeData } from "../pageData";

import { HomeFrame, Nowrap } from "./HomeFrame";
import { THomeLanguage } from "./languages";
import styles from "./Home.module.css";

// The homepage, direction C of design/project. The copy is in data/home.yaml

export function HomePage({ language }: { language: THomeLanguage }) {
  const copy = homeData[language];
  return (
    <HomeFrame language={language}>
      <div className={styles.route}>
        <header className={styles.open}>
          <div>
            <h1 className={styles.stop}>
              <Nowrap pieces={copy.headline} />
              <span className={styles.sub}>{copy.subline}</span>
            </h1>
          </div>
          <div className={styles.face} role="img" aria-label="Leo Selig" />
        </header>

        <section className={styles.sec}>
          <h2 className={styles.stop}>{copy.offers.title}</h2>
          <div className={styles.offers}>
            {copy.offers.entries.map((offer, index) => (
              <div className={styles.offer} key={offer.title}>
                <div className={styles.sign}>
                  {/* A and B, not 1 and 2: they're choices, not steps */}
                  <span>{String.fromCharCode(65 + index)}</span>
                  <h3>{offer.title}</h3>
                </div>
                <dl className={styles.rows}>
                  <div>
                    <dt>{copy.offers.labels.for}</dt>
                    <dd>{offer.for}</dd>
                  </div>
                  <div>
                    <dt>{copy.offers.labels.firstWeek}</dt>
                    <dd>{offer.firstWeek}</dd>
                  </div>
                  <div>
                    <dt>{copy.offers.labels.outcome}</dt>
                    <dd>{offer.outcome}</dd>
                  </div>
                </dl>
                <p className={styles.rate}>
                  <span>{copy.offers.labels.rate}</span>{" "}
                  <span>{offer.rate}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.sec}>
          <h2 className={styles.stop}>{copy.clients.title}</h2>
          <ul className={styles.clients}>
            {homeData.clients.map((client) => (
              <li key={client}>{client}</li>
            ))}
            <li className={styles.more}>{copy.clients.more}</li>
          </ul>
        </section>

        <section className={classNames(styles.sec, styles.work)}>
          <h2 className={styles.stop}>{copy.work.title}</h2>
          <ul className={styles.opinions}>
            {copy.work.opinions.map((opinion) => (
              <li key={opinion}>{opinion}</li>
            ))}
          </ul>
          <figure className={styles.quote}>
            <blockquote>{copy.work.quote}</blockquote>
            <figcaption>
              <b>{homeData.quote.author}</b>
              {homeData.quote.role}
            </figcaption>
          </figure>
          <p className={styles.areas}>{copy.work.areas}</p>
        </section>

        <footer className={styles.end}>
          <h2 className={styles.stop}>{copy.end.title}</h2>
          <a className={styles.cta} href={`mailto:${contactData.emailAddress}`}>
            {contactData.emailAddress}
          </a>
        </footer>
      </div>
    </HomeFrame>
  );
}
