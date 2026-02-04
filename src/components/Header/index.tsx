import cao from  "../../assets/cao.svg"
import coracao from "../../assets/coracao.svg"

import styles from "./styles.module.css"

export function Header() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.logo}>
              <div className={styles.logoImage}>
                <img src={cao} alt="Logo" /> 
              </div>
              <div>
                <h1>PetMatch</h1>
                <p>Encontre seu melhor amigo</p>
              </div>
            </div>
                      
            <div className={styles.adoptWithLove}>
                <img src={coracao} alt="coração" />
                <span>Adote com amor</span>
            </div>
          </div>
      </header>
    </div>
    
  )
}