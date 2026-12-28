import { sitePath } from "@/lib/site-path";
import { projects } from "@/lib/projects";
import { Fragment, type ReactNode } from "react";
import type { BureauProduct } from "@/lib/bureau-products";
import { productStory, type ProductTake } from "@/lib/product-takes";
import { ChitaVault } from "@/components/chita-vault";
import { ZnamenkaCase } from "@/components/znamenka-case";
import { ClientCases } from "@/components/client-cases";
import { TzBrief } from "@/components/tz-brief";
import { AgoPlanting } from "@/components/ago-planting";
import { AleksandrovCase } from "@/components/aleksandrov-case";
import { ChocolateCase } from "@/components/chocolate-case";

function linkedText(paragraph: string, links: { phrase: string; href: string }[]): ReactNode {
  const hits = links
    .map((link) => ({ link, at: paragraph.indexOf(link.phrase) }))
    .filter((hit) => hit.at >= 0)
    .sort((a, b) => a.at - b.at);
  if (!hits.length) return paragraph;
  const nodes: ReactNode[] = [];
  let cursor = 0;
  hits.forEach(({ link, at }) => {
    if (at < cursor) return;
    nodes.push(paragraph.slice(cursor, at));
    nodes.push(<a key={`${link.phrase}-${at}`} href={sitePath(link.href)}>{link.phrase}</a>);
    cursor = at + link.phrase.length;
  });
  nodes.push(paragraph.slice(cursor));
  return nodes;
}

const worksFor: Record<string, string> = {
  "stage-p": "Стадия П",
  "stage-r": "Стадия Р",
  survey: "Обследование зданий",
  spatial: "Объёмно-планировочные решения",
  feasibility: "ТЭО",
  sketch: "Эскизная концепция",
  ago: "АГО",
  roadmap: "Дорожная карта",
  client: "Технический заказчик",
  "general-designer": "Генеральный проектировщик",
  cm: "Управление строительством",
  supervision: "Авторский надзор",
};

const quietLabels = ["Для кого и когда", "Что в результате?", "Как работаем", "Почему это важно", "Формат и следующий шаг"] as const;

function takeClass(take: ProductTake) {
  const solo = take.eyebrow && !take.image && !take.brief && !take.board ? " p-take-solo" : "";
  if (take.brief) return "p-take p-take-brief";
  if (take.kind === "left") return "p-take p-take-left";
  if (take.kind === "wide") return "p-take p-take-wide";
  if (take.kind === "note") return "p-take p-take-note";
  return `p-take${solo}`;
}

export function TakeBlock({ take }: { take: ProductTake }) {
  if (take.kind === "aleksandrov") {
    return <AleksandrovCase title={take.title} text={take.text} />;
  }

  if (take.kind === "chocolate") {
    return <ChocolateCase title={take.title} text={take.text} />;
  }

  if ((take.kind === "route" || take.kind === "pairs" || take.kind === "sheets" || take.kind === "forks") && take.steps) {
    return (
      <section className={`p-city p-${take.kind}`} aria-label={take.title}>
        <div>
          <h2>{take.title}</h2>
          {take.text ? <p>{take.text}</p> : null}
        </div>
        <ol>
          {take.steps.map((step) =>
            take.kind === "pairs" ? (
              <li key={step.name}>
                <p><em>Запрос заказчика</em>{step.name}{step.note ? <small>{step.href ? <a href={sitePath(step.href)}>{step.note}</a> : step.note}</small> : null}</p>
                <p><em>Задача в ТЗ</em>{step.line}</p>
              </li>
            ) : (
              <li key={step.name}>
                <strong>{step.name}</strong>
                <span>{step.line}</span>
              </li>
            ),
          )}
        </ol>
      </section>
    );
  }

  if (take.kind === "duo" && take.frames) {
    return (
      <section className="p-duo" aria-label={take.title}>
        <div className="p-duo-copy">
          <h2>{take.title}</h2>
          {take.text ? <p>{take.text}</p> : null}
        </div>
        <div className="p-duo-pics">
          {take.frames.map((frame) => (
            <img key={frame.src} src={sitePath(frame.src)} alt="" className={frame.wide ? "is-desk" : "is-air"} />
          ))}
        </div>
      </section>
    );
  }

  if (take.kind === "moves" && take.steps) {
    return (
      <section className="p-moves" aria-label={take.title}>
        <div>
          <h2>{take.title}</h2>
          {take.text ? <p className="p-moves-lead">{take.text}</p> : null}
        </div>
        <ol>
          {take.steps.map((step) => (
            <li key={step.name}>
              <strong>{step.name}</strong>
              <span>{step.line}</span>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (take.planting) return <AgoPlanting />;

  if (take.columns?.length) {
    return (
      <section className="p-take p-take-columns" aria-label={take.title}>
        <h2>{take.title}</h2>
        <div>
          {take.columns.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
    );
  }

  if (take.kind === "reel") {
    return (
      <section className={`p-reel${take.title || take.text ? "" : " p-reel-bare"}`} aria-label={take.title || "Кадры"}>
        {take.title || take.text ? (
          <div className="p-reel-copy">
            {take.title ? <h2>{take.title}</h2> : null}
            {take.text ? <p>{take.text}</p> : null}
          </div>
        ) : null}
        <div className="p-reel-track">
          {take.frames?.map((frame) => (
            <img
              key={frame.src}
              src={sitePath(frame.src)}
              alt=""
              className={frame.wide ? "is-wide" : frame.narrow ? "is-narrow" : undefined}
            />
          ))}
        </div>
      </section>
    );
  }

  if (take.kind === "review" && take.logo && take.image) {
    return (
      <section className="p-review p-review--customer" aria-label="Отзыв">
        <img src={sitePath(take.image)} alt="" />
        <div>
          {take.title ? <h2>{take.title}</h2> : null}
          {take.text ? <blockquote>{take.text}</blockquote> : null}
          <p className="p-review-sign">
            <span className="p-review-who">{take.sign || "Главный инженер"}<span>{take.signMeta || "Доброград"}</span></span>
            <img className="p-review-logo" src={sitePath(take.logo)} alt="Доброград" />
          </p>
        </div>
      </section>
    );
  }
  if (take.kind === "review") {
    return (
      <section className="p-review" aria-label="Отзыв">
        <img src={sitePath("/assets/portfolio/saburovo/voice.jpg")} alt="" />
        <div>
          <p className="p-review-kicker">Ценность, сказанная заказчиком</p>
          <h2>{take.title}</h2>
          {take.text ? <blockquote>{take.text}</blockquote> : null}
          <p className="p-review-sign">Главный инженер<span>Доброград</span></p>
        </div>
      </section>
    );
  }

  const links = take.links ?? (take.link ? [take.link] : []);
  const imageFirst = take.kind === "left" || take.kind === "wide";
  const copy = (
    <div>
      {take.eyebrow ? <p className="p-take-eyebrow">{take.eyebrow}</p> : null}
      <h2>{take.title}</h2>
      {take.text.split(/\n\n+/).filter(Boolean).map((paragraph) => (
        <p key={paragraph}>{linkedText(paragraph, links)}</p>
      ))}
    </div>
  );
  const vault = take.kind === "vault";
  const image = vault ? (
    <ChitaVault />
  ) : take.brief === "ventilation" ? (
    <TzBrief />
  ) : take.board ? (
    <aside className="chita-board">
      <img src={sitePath(take.board.image)} alt={take.board.alt} />
      <div className="chita-key">
        <div className="chita-modes">
          <span>{take.board.modesLabel}</span>
          <p>{take.board.modes[0]}<i>→</i>{take.board.modes[1]}</p>
        </div>
      </div>
      <div className="chita-notes">
        <dl>
          {take.board.stats.map((stat) => (
            <div key={stat.value}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </aside>
  ) : take.image ? (
    <figure className="p-take-media">
      {take.image.endsWith(".mp4") ? (
        <video src={sitePath(take.image)} aria-label={take.caption} autoPlay muted loop playsInline />
      ) : (
        <img src={sitePath(take.image)} alt={take.imageAlt ?? ""} />
      )}
      {take.caption ? (
        <figcaption>
          <strong>{take.caption}</strong>
          {take.captionNote ? <span>{take.captionNote}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  ) : null;

  return (
    <section id={vault || take.example === "znamenka" ? "calculation" : take.brief ? "tz" : undefined} className={`${takeClass(take)}${take.caseStudy ? " p-take-case-study" : ""}${vault || take.board || take.link || take.links ? " p-take-exhibit" : ""}`}>
      {imageFirst ? image : copy}
      {imageFirst ? copy : image}
      {take.caseStudy ? (
        <div className="p-take-case-note">
          <h3>{take.caseStudy.title}</h3>
          {take.caseStudy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {take.caseStudy.href ? (
            <a className="p-take-case-link" href={sitePath(take.caseStudy.href)}>{take.caseStudy.hrefLabel}</a>
          ) : null}
        </div>
      ) : null}
      {take.quote ? (
        <figure className="p-take-case-quote">
          <img src={sitePath(take.quote.image)} alt="" />
          <figcaption>
            <blockquote>{take.quote.text}</blockquote>
            <p>{take.quote.name}<span>{take.quote.role}</span></p>
          </figcaption>
        </figure>
      ) : null}
    </section>
  );
}

export function StageStandard({ product }: { product: BureauProduct }) {
  const story = productStory(product.slug);
  if (!story) return null;

  const nodes: Array<{ key: string; take?: ProductTake; label?: string; text?: string }> = [];

  if (product.slug === "survey") {
    const early = [
      { label: "Для кого и когда", text: product.who },
      { label: "Что в результате?", text: product.gets },
    ];
    let earlyIndex = 0;
    story.takes.forEach((take, index) => {
      if (take.title === "Нормативная экспертиза.") {
        nodes.push({ key: "quiet-why", label: "Почему это важно", text: product.why });
      }
      nodes.push({ key: `take-${index}`, take });
      if (take.kind !== "review" && take.title !== "Нормативная экспертиза." && earlyIndex < early.length) {
        nodes.push({ key: `quiet-${earlyIndex}`, ...early[earlyIndex] });
        earlyIndex += 1;
      }
    });
    nodes.push({ key: "quiet-next", label: "Формат и следующий шаг", text: product.next });
  } else if (product.slug === "spatial") {
    const early = [
      { label: "Для кого и когда", text: product.who },
      { label: "Что в результате?", text: product.gets },
    ];
    let earlyIndex = 0;
    story.takes.forEach((take, index) => {
      if (take.title === "Связка с АГО.") {
        nodes.push({ key: "quiet-why", label: "Почему это важно", text: product.why });
      }
      nodes.push({ key: `take-${index}`, take });
      if (take.kind !== "review" && take.title !== "Связка с АГО." && earlyIndex < early.length) {
        nodes.push({ key: `quiet-${earlyIndex}`, ...early[earlyIndex] });
        earlyIndex += 1;
      }
    });
    nodes.push({ key: "quiet-next", label: "Формат и следующий шаг", text: product.next });
  } else if (product.slug === "feasibility" || product.slug === "sketch" || product.slug === "roadmap" || product.slug === "ago") {
    const quiets = [
      { label: "Для кого и когда", text: product.who },
      { label: "Что в результате?", text: product.gets },
      { label: "Формат и следующий шаг", text: product.next },
    ];
    let quietIndex = 0;
    let getsAfterReview = false;
    story.takes.forEach((take, index) => {
      nodes.push({ key: `take-${index}`, take });
      if (take.kind === "review") {
        if (getsAfterReview) {
          nodes.push({ key: "quiet-gets", label: "Что в результате?", text: product.gets });
          getsAfterReview = false;
        }
        return;
      }
      if (quietIndex >= quiets.length) return;
      if (quietIndex === 1) getsAfterReview = true;
      else nodes.push({ key: `quiet-${quietIndex}`, ...quiets[quietIndex] });
      quietIndex += 1;
    });
    if (getsAfterReview) nodes.push({ key: "quiet-gets", label: "Что в результате?", text: product.gets });
    while (quietIndex < quiets.length) {
      nodes.push({ key: `quiet-${quietIndex}`, ...quiets[quietIndex] });
      quietIndex += 1;
    }
  } else {
    const quiets = [product.who, product.gets, product.how, product.why, product.next];
    let quietIndex = 0;
    story.takes.forEach((take, index) => {
      nodes.push({ key: `take-${index}`, take });
      if (take.kind !== "review" && quietIndex < quiets.length) {
        nodes.push({ key: `quiet-${quietIndex}`, label: quietLabels[quietIndex], text: quiets[quietIndex] });
        quietIndex += 1;
      }
    });
    while (quietIndex < quiets.length) {
      nodes.push({ key: `quiet-${quietIndex}`, label: quietLabels[quietIndex], text: quiets[quietIndex] });
      quietIndex += 1;
    }
  }

  const visible = nodes
    .filter((node) => !(product.slug === "client" && node.label === "Формат и следующий шаг"))
    .filter((node) => !(product.slug === "general-designer" && node.label === "Формат и следующий шаг"))
    .filter((node) => !(product.slug === "roadmap" && node.label === "Формат и следующий шаг"))
    .filter((node) => !(product.slug === "cm" && (node.label === "Как работаем" || node.label === "Формат и следующий шаг")));
  if (product.slug === "client" || product.slug === "general-designer") {
    const whoAt = visible.findIndex((node) => node.label === "Для кого и когда");
    if (whoAt > 0) visible.unshift(visible.splice(whoAt, 1)[0]);
  }
  if (product.slug === "client") {
    const pick = (match: (node: (typeof visible)[number]) => boolean) => visible.find(match);
    const lead = [
      pick((node) => node.label === "Для кого и когда"),
      pick((node) => node.take?.title === "Весь комплект на месте."),
      pick((node) => node.take?.kind === "reel"),
      pick((node) => node.label === "Что в результате?"),
      pick((node) => node.take?.kind === "sheets"),
    ].filter((node) => node !== undefined);
    const rest = visible.filter((node) => !lead.includes(node));
    visible.splice(0, visible.length, ...lead, ...rest);
  }
  const shown = story.works
    .map((slug) => projects.find((item) => item.slug === slug))
    .filter((item) => item !== undefined);

  return (
    <>
      {visible.map((node) =>
        node.take ? (
          <Fragment key={node.key}>
            <TakeBlock take={node.take} />
            {node.take.example === "znamenka" ? <ZnamenkaCase /> : null}
          </Fragment>
        ) : (
          <section className="p-quiet" key={node.key}>
            <h2>{node.label}</h2>
            <p>{node.text}</p>
          </section>
        ),
      )}
      {shown.length > 0 ? (
      <section className="p-works" aria-label="Проекты">
        <h2>{worksFor[product.slug] ?? product.title} для:</h2>
        <div>
          {shown.map((project) => (
            <a href={sitePath(`/portfolio/${project.slug}`)} key={project.slug}>
              <img src={sitePath(`/assets/${project.image}.jpg`)} alt="" style={"imagePosition" in project && project.imagePosition ? { objectPosition: project.imagePosition } : undefined} />
              <h3>{story.workTitles?.[project.slug] ?? project.name}</h3>
              <p className="p-work-slogan">— {project.caption}</p>
              <p>{project.place}</p>
            </a>
          ))}
        </div>
      </section>
      ) : null}
      {product.slug === "client" ? <ClientCases /> : null}
    </>
  );
}
