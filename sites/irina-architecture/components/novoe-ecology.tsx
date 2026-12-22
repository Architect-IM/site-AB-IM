import { sitePath } from "@/lib/site-path";
import styles from "./novoe-ecology.module.css";

const steps = [
  ["01", "Жёсткость", "Не плитой. Стойки связи в каркасе, особенно у ленточного остекления."],
  ["02", "Снаружи", "Вместо обшивки и ветрозащиты из ОСБ — Gyproc. Высший уровень экомаркировки."],
  ["03", "Изнутри", "Гипсокартон. ОСБ в помещение не заходит."],
] as const;

export function NovoeEcology() {
  return (
    <section className={styles.block} aria-label="Экологичность каркаса">
      <div className={styles.voice}>
        <figure>
          <img src={sitePath("/assets/andrey-streltsov.jpg")} alt="" />
          <figcaption>
            Андрей Стрельцов
            <span>Главный конструктор бюро</span>
          </figcaption>
        </figure>
        <div>
          <blockquote>
            Экологичность для заказчика была не пожеланием. Он в этом разбирался и задал высокую планку. Основная задача — уйти от ОСБ.
          </blockquote>
          <ol>
            {steps.map(([num, title, text]) => (
              <li key={num}>
                <span>{num}</span>
                <strong>{title}</strong>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className={styles.base}>В основе — сухой строганый брус.</p>
        </div>
      </div>

      <div className={styles.pies}>
        <header>
          <h2>Пироги не из типового узла.</h2>
          <p>Материала не больше, чем нужно. Состав взяли из финских карт каркасных домов.</p>
        </header>

        <article>
          <WallPie />
          <div>
            <h3>Стена дышит</h3>
            <p>Внутри — многослойная армированная крафт-бумага. Это основная пароизоляция финских каркасных домов: стена не запечатана плёнкой.</p>
          </div>
        </article>

        <article>
          <QuietPie />
          <div>
            <h3>Тишина</h3>
            <p>Gyproc кладём в три слоя в полах и в два — в потолках.</p>
          </div>
        </article>

        <article>
          <TerracePie />
          <div>
            <h3>Открытая терраса</h3>
            <p>Пол на регулируемых опорах. Дренажная мембрана и направляемая гидроизоляция в два слоя. Вода собирается внутри пола и уходит через парапетную воронку в трубу с электрообогревом.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function WallPie() {
  return (
    <figure>
      <svg viewBox="0 0 360 168" role="img" aria-label="Разрез стены: гипсокартон, крафт-бумага, брус со связью, Gyproc">
        <rect x="16" y="28" width="22" height="112" className={styles.board} />
        <rect x="42" y="28" width="10" height="112" className={styles.kraft} />
        <path d="M44 36 l6 8 M44 52 l6 8 M44 68 l6 8 M44 84 l6 8 M44 100 l6 8 M44 116 l6 8" className={styles.hatch} />
        <rect x="64" y="28" width="16" height="112" className={styles.timber} />
        <rect x="148" y="28" width="16" height="112" className={styles.timber} />
        <path d="M80 132 L148 36" className={styles.brace} />
        <rect x="176" y="28" width="18" height="112" className={styles.gyproc} />
        <text x="27" y="158">ГКЛ</text>
        <text x="47" y="158">крафт</text>
        <text x="92" y="158">брус и связь</text>
        <text x="185" y="158">Gyproc</text>
        <text x="214" y="86">улица</text>
        <text x="8" y="18">внутри</text>
      </svg>
    </figure>
  );
}

function QuietPie() {
  return (
    <figure>
      <svg viewBox="0 0 360 168" role="img" aria-label="Три слоя Gyproc в полу и два в потолке">
        <text x="16" y="22">пол · 3 слоя</text>
        <rect x="16" y="32" width="200" height="8" className={styles.gyproc} />
        <rect x="16" y="42" width="200" height="8" className={styles.gyproc} />
        <rect x="16" y="52" width="200" height="8" className={styles.gyproc} />
        <rect x="28" y="68" width="14" height="36" className={styles.timber} />
        <rect x="188" y="68" width="14" height="36" className={styles.timber} />
        <path d="M42 86 H188" className={styles.brace} />
        <text x="16" y="128">потолок · 2 слоя</text>
        <rect x="16" y="136" width="200" height="8" className={styles.gyproc} />
        <rect x="16" y="146" width="200" height="8" className={styles.gyproc} />
        <text x="232" y="58">брус</text>
      </svg>
    </figure>
  );
}

function TerracePie() {
  return (
    <figure>
      <svg viewBox="0 0 360 168" role="img" aria-label="Пол террасы: мембрана, два слоя гидроизоляции, воронка и обогреваемая труба">
        <rect x="24" y="36" width="250" height="10" className={styles.timber} />
        <path d="M24 54 H274" className={styles.water} />
        <path d="M24 62 H274" className={styles.water} />
        <circle cx="48" cy="78" r="4" className={styles.dot} />
        <circle cx="72" cy="78" r="4" className={styles.dot} />
        <circle cx="96" cy="78" r="4" className={styles.dot} />
        <circle cx="120" cy="78" r="4" className={styles.dot} />
        <circle cx="144" cy="78" r="4" className={styles.dot} />
        <circle cx="168" cy="78" r="4" className={styles.dot} />
        <circle cx="192" cy="78" r="4" className={styles.dot} />
        <circle cx="216" cy="78" r="4" className={styles.dot} />
        <circle cx="240" cy="78" r="4" className={styles.dot} />
        <path d="M40 96 v18 M90 96 v18 M150 96 v18 M210 96 v18" className={styles.brace} />
        <path d="M32 114 h16 M82 114 h16 M142 114 h16 M202 114 h16" className={styles.brace} />
        <rect x="262" y="28" width="16" height="96" className={styles.board} />
        <path d="M250 70 h12 v8 h28 v46" className={styles.flow} />
        <path d="M286 108 v28" className={styles.flow} />
        <path d="M278 118 q8 6 16 0 M278 128 q8 6 16 0" className={styles.heat} />
        <text x="24" y="158">опоры</text>
        <text x="150" y="158">мембрана</text>
        <text x="268" y="158">труба</text>
      </svg>
    </figure>
  );
}
