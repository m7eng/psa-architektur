import Message from './Message'
import './App.css'
import { Container } from 'react-bootstrap'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Impressum from './Impressum'
import Datenschutz from './Datenschutz'
import Architektur from './Elementiertesbauen'
import Sanierung from './Sanierung'
import Projektentwicklung from './Modularesbauen'
import Elementiertesbauen from './Elementiertesbauen'
import Modularesbauen from './Modularesbauen'
function App() {
  return (
    <>
      <Container fluid>
        <Routes>
          <Route path="/" element={<Message />} />
          <Route path="/start" element={<Home />} />
          <Route path="/ueber-uns" element={<About />} />
          <Route path="/kontakt" element={<Contact />} />
          <Route path="/impressum" element={<Impressum />} />
          <Route path="/datenschutz" element={<Datenschutz />} />
          <Route path="/modulares-bauen" element={<Modularesbauen />} />
          <Route path="/sanierung" element={<Sanierung />} />
          <Route path="/elementiertes-bauen" element={<Elementiertesbauen />} />
        </Routes>
      </Container>
    </>
  )
}

export default App
