import styles from "./app.module.css";
import { Header } from "./components/Header"
import { HeroSection } from "./components/Section/HeroSection";
import { DogList } from "./components/Table/DogList";

export default function App()
{
  return (
  <div className={styles.container}>
    <main>

      <Header />
      <HeroSection />      
      <DogList />
    </main>
  </div>
  )
}