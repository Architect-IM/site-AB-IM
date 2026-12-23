import { sitePath } from "@/lib/site-path";
import styles from "./mmz-project.module.css";

export function MmzCover({ layout }: { layout: "card" | "client" | "wide" }) {
  return (
    <span className={`${styles.cover} ${styles[layout]}`}>
      <img
        src={sitePath("/assets/portfolio/mmz/plan.png")}
        alt={layout === "card" ? "План цеха по очистке сточных вод гальванического производства" : ""}
        width="1548"
        height="773"
        loading="lazy"
      />
    </span>
  );
}
