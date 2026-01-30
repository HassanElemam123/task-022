import './App.css'
import NavBar from './components/NavBar/NavBar.jsx';
import Hero from './components/HeroSec/Hero.jsx';
import Cards from './components/GridCards/cards.jsx';
import Recommended from './components/Recommended/Recommended.jsx';
import Footer from './components/Footer/Footer.jsx';

function App() {
  return (
    <>
      <NavBar />
      <Hero />
      <Cards />
      <Recommended />
      <Footer />
    </>
  )
}

export default App
