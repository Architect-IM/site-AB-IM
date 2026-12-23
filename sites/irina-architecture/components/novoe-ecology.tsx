import { sitePath } from "@/lib/site-path";
import styles from "./novoe-ecology.module.css";

export function NovoeEcology() {
  return (
    <section className={styles.block} aria-label="Слово конструктору">
      <div className={styles.voice}>
        <p className={styles.kicker}>Слово конструктору</p>
        <figure>
          <img src={sitePath("/assets/andrey-streltsov.jpg")} alt="" />
          <figcaption>
            Андрей Стрельцов
            <span>Главный конструктор бюро</span>
          </figcaption>
        </figure>
        <div>
          <h2>Каркасный дом с повышенными экологическими стандартами</h2>
          <blockquote>
            <p>В этом проекте я впервые на практике столкнулся с запросом клиента на экологичность каркасного дома. Тема живая — при известных плюсах каркасного домостроения экология не является его сильной стороной. Пришлось довольно глубоко в это погрузиться, в том числе изучить лучшие мировые практики. Вот что получилось:</p>
          </blockquote>
        </div>
      </div>

      <div className={styles.pies}>
        <article>
          <Shot src="/assets/portfolio/novoe/kraft.jpg" alt="Крафт-бумага на стене каркаса" />
          <div>
            <h3>Крафт-бумага вместо пароизоляционной плёнки</h3>
            <p>Внутри — многослойная армированная крафт-бумага. Это основная пароизоляция финских каркасных домов: стена не запечатана плёнкой.</p>
          </div>
        </article>

        <article>
          <Shot src="/assets/portfolio/novoe/gypsum.jpg" alt="Три слоя гипсокартона на полу" />
          <div>
            <h3>Гипсокартон вместо фанеры и OSB</h3>
            <p>В качестве плитных обшивок мы предложили использовать гипсокартон внутри, и Gyproc (материал с высшим уровнем экомаркировки стройматериалов) снаружи и в перекрытиях.</p>
          </div>
        </article>

        <article>
          <Shot src="/assets/portfolio/novoe/beam.jpg" alt="Сшитая балка из сухого строганого бруса 50 на 200" />
          <div>
            <h3>Сухой строганый брус вместо клеёного</h3>
            <p>Основным материалом каркаса решено использовать сухой строганый брус хвойных пород. Кроме монтажных и эксплуатационных преимуществ у него есть ещё то, чего нет у клеёного бруса — максимальная экологичность.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <figure>
      <img src={sitePath(src)} alt={alt} />
    </figure>
  );
}
