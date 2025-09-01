import { useColor } from "../../context/ColorContext";
import styles from "./style.module.css";

export default function DisplayName() {
  const { color } = useColor();

  return (
     <div className={styles.container}>
    <h1 className={styles.title} style={{ color }}>
      My Name vanshu : )
    </h1>
   </div>
  );
}
