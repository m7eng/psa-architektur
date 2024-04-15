import Message from './Message'
import './App.css'
import { Container } from 'react-bootstrap'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Impressum from './Impressum'
import Datenschutz from './Datenschutz'
import Gallerie from './Gallerie'
import Baukonzepte from './Baukonzepte'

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
          <Route path="/baukonzepte" element={<Baukonzepte />} />
          <Route path="/gallerie" element={<Gallerie />} />

        </Routes>
      </Container>
    </>
  )
}

export default App
