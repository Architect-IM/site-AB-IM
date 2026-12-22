import { sitePath } from "@/lib/site-path";
import { PlesDrawing } from "./ples-drawing";
import styles from "./ples-plan.module.css";

// Координаты выносок на исходном листе 2000 × 1414.
// Для обзорного вида оставляем четыре основные подписи, остальные — на полном листе.
const upper = [[562, 685], [661, 657], [776, 610], [802, 576], [848, 688], [880, 655], [1339, 646], [1497, 609], [1529, 677]];
const lower = [[736, 735], [838, 854], [884, 943], [920, 835], [978, 795], [1189, 939], [1145, 857], [1436, 733]];

export function PlesPlan() {
  const plan = sitePath("/assets/portfolio/ples/plan.jpg");

  return (
    <section id="plan" className={styles.sheet} aria-label="План приёмного дома в Плёсе">
      <PlesDrawing src={plan}>
        <span className={styles.plate}>
          <svg viewBox="300 266 1440 872" aria-hidden="true">
            <defs>
              <image id="ples-sheet" href={plan} width="2000" height="1414" />
              <clipPath id="ples-house">
                <path d="M350 484L431 439 510 406 553 406 553 391 583 391 607 418 653 403 762 522 844 490 1046 694 1050 718 1121 707 1103 642 1188 610 1164 587 1248 553 1336 534 1336 520 1359 520 1380 550 1471 514 1530 576 1575 555 1678 622 1670 709 1402 819 1402 938 1205 1020 1155 1020 1023 994 851 1047 774 1061 656 1037 627 946 664 891 570 878 360 669 469 625Z"/>
              </clipPath>
              <clipPath id="ples-stems">
                {upper.map(([x, y]) => <rect key={x} x={x - 2} width="4" height={y} />)}
                {lower.map(([x, y]) => <rect key={x} x={x - 2} y={y} width="4" height="600" />)}
                <rect x="656" y="881" width="4" height="180" />
                <rect x="1325" y="964" width="4" height="75" />
              </clipPath>
              <clipPath id="ples-upper-dots">
                {upper.map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}
              </clipPath>
              <clipPath id="ples-lower-dots">
                {lower.map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" />)}
              </clipPath>
            </defs>
            <g clipPath="url(#ples-house)">
              <use href="#ples-sheet" />
              {/* Вместо лишних выносок показываем узкие полосы с соседнего
                  участка листа. При открытии используется исходный JPG. */}
              <g clipPath="url(#ples-stems)"><use href="#ples-sheet" x="3.6" /></g>
              <g clipPath="url(#ples-upper-dots)"><use href="#ples-sheet" x="-9" y="-4" /></g>
              <g clipPath="url(#ples-lower-dots)"><use href="#ples-sheet" x="9" y="4" /></g>
            </g>
            <g className={styles.guides}>
              <path className={styles.wide} d="M595 421V346H334M1438 532V346H1700M658 881V1093H334M1327 964V1093H1700"/>
              <path className={styles.small} d="M595 421V284M1438 532V284M658 881V1120M1327 964V1120"/>
            </g>
          </svg>
          <span className={styles.office}>Переговорная</span>
          <span className={styles.bedrooms}>Гостевые комнаты</span>
          <span className={styles.living}>Гостиная-столовая</span>
          <span className={styles.service}>Служебное крыло</span>
        </span>
      </PlesDrawing>
    </section>
  );
}
