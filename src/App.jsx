import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import News from './components/News'
import Articles from './components/Articles'

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <News />
        <Articles />
      </main>
    </>
  )
}

export default App