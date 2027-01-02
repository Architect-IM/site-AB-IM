import { sitePath } from "@/lib/site-path";
import styles from "./chocolate-case.module.css";

const stages = [
  {
    title: "Обследование",
    image: "/assets/bureau/chocolate/entrance-before.jpg",
    alt: "Вход в бывшее овощехранилище на фотографии из технического отчёта",
    text: "Мы обследовали здание и составили ведомость дефектов с фотографиями. В кирпичной кладке нашли трещины шириной до 8 мм. Над окнами местами осыпался бетон и оголилась арматура.",
  },
  {
    title: "Проект реконструкции",
    image: "/assets/bureau/chocolate/entrance-design.png",
    alt: "Рабочий чертёж фасада с витражом на месте прежнего входа",
    text: "По результатам обследования мы подготовили рабочую документацию. На чертежах показали, где восстановить кладку и защитный слой бетона. Для входа спроектировали витраж.",
    drawing: true,
  },
  {
    title: "Фабрика сегодня",
    image: "/assets/portfolio/pokrovskiy-pryanik/img_0360.jpg",
    alt: "Остеклённый вход с пандусом на действующей шоколадной фабрике",
    text: "Фабрика выпускает шоколад и принимает экскурсии. Мы проложили маршрут для гостей над цехом. Через стекло видно, как делают конфеты, и группы не мешают работе кондитеров.",
  },
];

export function ChocolateCase({ title, text }: { title: string; text: string }) {
  return (
    <article id="chocolate" aria-labelledby="chocolate-title" className={styles.case}>
      <div className={styles.intro}>
        <p className={styles.kicker}>«Покровский пряник» · 2023</p>
        <h3 id="chocolate-title">{title}</h3>
        <p>{text}</p>
      </div>
      <ol className={styles.stages}>
        {stages.map((stage, index) => (
          <li key={stage.title}>
            <img
              className={stage.drawing ? styles.drawing : undefined}
              src={sitePath(stage.image)}
              alt={stage.alt}
              loading="lazy"
              decoding="async"
            />
            <h4><span aria-hidden="true">0{index + 1}</span>{stage.title}</h4>
            <p>{stage.text}</p>
          </li>
        ))}
      </ol>
      <a className={styles.link} href={sitePath("/portfolio/pokrovskiy-pryanik/#chocolate")}>
        Проект в портфолио
      </a>
    </article>
  );
}
