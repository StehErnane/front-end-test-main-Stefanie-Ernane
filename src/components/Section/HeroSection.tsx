import Styles from "./styles.module.css"


export function HeroSection() {
  return (
    <div className={Styles.container}>
      <div className={Styles.padding} >
        <div className={Styles.adocaoResponsavel} >
          <span>Adoção Responsável</span>
        </div>
        <h2 >
          Encontre seu novo melhor amigo
        </h2>
        <p >
          Navegue por nossa lista de cachorros disponíveis para adoção. 
          Use os filtros para encontrar o companheiro perfeito para você.
        </p>
      </div>
    </div>
  );
}
