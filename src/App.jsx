import heroImg from './assets/hero.png'
import './App.css'
import Definition from './components/Definition'
import { items } from "./assets/content.json"

function App() {

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
        </div>
        <div>
          <h1>CICD</h1>
          <p>with github actions</p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        {items.map((item, index) => (
          <Definition key={`${item.title}-${index}`} title={item.title} description={item.definition} />
        ))}
      </section>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App
