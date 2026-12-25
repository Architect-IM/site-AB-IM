import { sitePath } from "@/lib/site-path";
import { bureauProduct } from "@/lib/bureau-products";
import type { projects } from "@/lib/projects";
import { essays, type Essay } from "@/lib/essays";
import { PhotoRail } from "@/components/photo-rail";
import { ProjectTalk } from "@/components/project-talk";
import { NextProject } from "@/components/next-project";

type Project = (typeof projects)[number];

export function ProjectEssay({ project, next, essayOverride }: { project: Project; next: Project; essayOverride?: Essay }) {
  const essay = essayOverride ?? essays[project.slug];
  if (!essay) return null;
  const src = (index: number) => sitePath(`/assets/portfolio/${project.slug}/${String(index + 1).padStart(2, "0")}.jpg`);
  const heroSrc = essay.heroImage ? sitePath(`/assets/${essay.heroImage}.jpg`) : src(0);
  const count = essay.alts.length;
  const pathSrc = essay.pathImage
    ? sitePath(`/assets/${essay.pathImage.path}.${essay.pathImage.format ?? "jpg"}`)
    : src(count - 1);
  const rail = essay.gallery
    ? essay.gallery.map(({ path, alt, position }) => ({ src: sitePath(`/assets/${path}.jpg`), alt, position, keepVisible: true }))
    : essay.alts.slice(2, Math.max(count - 1, 2)).map((alt, index) => ({ src: src(index + 2), alt }));
  const intro = (
    <section className="pp-open">
      <p className="pp-kicker">{essay.openKicker ?? project.place}</p>
      <h2>{essay.openTitle}</h2>
      <div className="pp-open-grid">
        {essay.open.map((column, index) => Array.isArray(column) ? (
          <div className="pp-open-column" key={index}>
            {column.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        ) : <p key={index}>{column}</p>)}
      </div>
    </section>
  );

  return (
    <main id="content" className={project.slug === "novoe" ? "inner-page pp pp-nerl" : "inner-page pp"}>
      <section className="pp-hero" data-project={project.slug}>
        <img src={heroSrc} alt={essay.alts[0] ?? project.name} />
        <div className="pp-hero-copy">
          <p className="section-label">{essay.label}</p>
          <h1>{essay.heroTitle ?? project.name}</h1>
          <p className="pp-hero-quote">{essay.showQuoteDash !== false && "— "}{essay.quote}</p>
        </div>
        {project.slug === "kadala" ? (
          <svg className="pp-kadala-domes" viewBox="0 0 1402 1122" aria-hidden="true" focusable="false">
            {/* Trace the original finials in photo coordinates so the title can pass behind them. */}
            <defs>
              <clipPath id="kadala-domes">
                <path d="M318.6 380h1.4v3h3.5v2H320v4h8.7v2H320l.4 17 3.7 2.2-.7 1.5-3-1.7.3 8
                  Q325 420 321.7 423.8 C323.2 437.8 342.4 443.5 342.4 456.4
                  Q342.8 465 335.8 471L336 475.5H309V471 Q300 465 300 456.5
                  C300 445 319 438 319.8 423.8 Q315.2 420 319 418L318.6 409
                  316 407.7 316.6 406.2 318.6 407.2 318.4 391H308.5V389H318.5V385H315V383H318.5Z" />
                <path d="M471.2 425h1.6v3h3.5v2h-3.5v3h7v2H473v17q4 3 0 6
                  C475 468 485 469 485 478Q485 484 480 488V491H466V488
                  Q461 485 461 478C461 470 470 467 471.6 458Q468 455 471.5 452
                  L471.3 435H465V433H471.3V430H468V428H471.2Z" />
              </clipPath>
            </defs>
            <image href={heroSrc} width="1402" height="1122" clipPath="url(#kadala-domes)" />
          </svg>
        ) : null}
      </section>

      {essay.keyMoveLayout ? intro : null}

      <ProjectTalk project={project} quote={essayOverride?.voice} />

      {!essay.keyMoveLayout ? intro : null}

      {!essay.keyMoveLayout && (count > 1 ? (
        <section className="pp-portrait">
          <img
            src={essay.portraitImage ? sitePath(`/assets/${essay.portraitImage.path}.jpg`) : src(1)}
            alt={essay.alts[1]}
            style={essay.portraitImage ? { objectPosition: essay.portraitImage.position } : undefined}
          />
          <div>
            <p className="pp-kicker">Ирина Михейкина</p>
            <p>{essay.voice}</p>
          </div>
        </section>
      ) : (
        <section className="pp-portrait">
          <img src={src(0)} alt={essay.alts[0]} />
          <div>
            <p className="pp-kicker">Ирина Михейкина</p>
            <p>{essay.voice}</p>
          </div>
        </section>
      ))}

      {essay.fullScreenImage ? (
        <figure className="pp-photo-screen">
          <img
            src={sitePath(`/assets/${essay.fullScreenImage.path}.jpg`)}
            alt={essay.fullScreenImage.alt}
            style={essay.fullScreenImage.position ? { objectPosition: essay.fullScreenImage.position } : undefined}
            loading="lazy"
          />
        </figure>
      ) : null}

      {rail.length > 1 ? <PhotoRail viewport={Boolean(essay.gallery)} photos={rail} /> : null}

      {count > 2 ? (
        <section className="pp-path">
          <img
            src={pathSrc}
            alt={essay.pathImage?.alt ?? essay.alts[count - 1]}
            style={essay.pathImage?.position ? { objectPosition: essay.pathImage.position } : undefined}
          />
          {project.slug === "kadala" ? (
            <span className="pp-path-scenery" aria-hidden="true">
              <span style={{ backgroundImage: `url("${pathSrc}")` }} />
            </span>
          ) : null}
          <div>
            <p className="pp-kicker">{essay.pathKicker}</p>
            <h2>{essay.pathTitle}</h2>
            {Array.isArray(essay.path)
              ? essay.path.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
              : <p>{essay.path}</p>}
          </div>
        </section>
      ) : null}

      {essay.pairedImages ? (
        <div className={essay.pairedImagesProtected ? "pp-pair pp-pair--protected" : "pp-pair"}>
          {essay.pairedImages.map((photo) => (
            <figure key={photo.path}>
              <img
                src={sitePath(`/assets/${photo.path}.jpg`)}
                alt={photo.alt}
                style={photo.position ? { objectPosition: photo.position } : undefined}
                loading="lazy"
              />
              <figcaption>{photo.alt}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      <section className="pp-turn">
        <p className="pp-kicker">Дальше — наша работа</p>
        <h2>{essay.turn}</h2>
        <p className="pp-facts">{essay.facts}</p>
      </section>

      <section className="pp-work">
        <img
          src={essay.workImage ? sitePath(`/assets/${essay.workImage.path}.jpg`) : src(Math.min(2, count - 1))}
          alt={essay.workImage?.alt ?? ""}
          style={essay.workImage?.position ? { objectPosition: essay.workImage.position } : undefined}
        />
        <div>
          <p>{essay.work}</p>
          <p className="pp-line">— {essay.line}</p>
        </div>
      </section>

      <section className="pp-moves">
        {essay.moves.map(([title, text], index) => (
          <article key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      {essay.afterMovesBlock ? (
        <>
          <section className="pp-path">
            <img
              src={sitePath(`/assets/${essay.afterMovesBlock.image.path}.jpg`)}
              alt={essay.afterMovesBlock.image.alt}
              style={essay.afterMovesBlock.image.position ? { objectPosition: essay.afterMovesBlock.image.position } : undefined}
              loading="lazy"
            />
            <div>
              <p className="pp-kicker">{essay.afterMovesBlock.kicker}</p>
              <h2>{essay.afterMovesBlock.title}</h2>
              <p>{essay.afterMovesBlock.text}</p>
            </div>
          </section>
          <div className="pp-pair">
            {essay.afterMovesBlock.pairedImages.map((photo) => (
              <figure key={photo.path}>
                <img
                  src={sitePath(`/assets/${photo.path}.jpg`)}
                  alt={photo.alt}
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                  loading="lazy"
                />
                <figcaption>{photo.alt}</figcaption>
              </figure>
            ))}
          </div>
        </>
      ) : null}

      {essay.workSummary ? (
        <>
          <section className="pp-two">
            <div>
              <p className="pp-kicker">Что сделали</p>
              <p>{essay.workSummary.done}</p>
            </div>
            <div>
              <p className="pp-kicker">Сейчас</p>
              <p>{essay.workSummary.now}</p>
            </div>
          </section>
          <section className="pp-products">
            <p className="pp-kicker">Из чего состояла работа</p>
            <div>
              {essay.workSummary.bureauServices.map((slug) => {
                const service = bureauProduct(slug);
                return service ? (
                  <a key={slug} href={sitePath(`/bureau/uslugi/${slug}`)}>
                    <span>Бюро</span>
                    <strong>{service.title}</strong>
                  </a>
                ) : null;
              })}
            </div>
          </section>
        </>
      ) : null}

      <NextProject next={next} />
    </main>
  );
}
