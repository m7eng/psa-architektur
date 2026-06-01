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
import Modularebauweise from './Modularebauweise'
import Elementiertebauweise from './Elementiertesbauen'
import Plattformbauweise from './Plattformbauweise'
import Novivu from './Novivu'
import Sanierung from './Sanierung'
import ImAufbau from './ImAufbau'
import ReactGA from 'react-ga4';
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

ReactGA.initialize("G-9XN092X84F");
import WerteSchaffen from './Werteschaffen'
import Blog1 from './blogs/Blog1'
import Blog2 from './blogs/Blog2'
import Blog3 from './blogs/Blog3'
import Moebel from './Moebel'

/* Siehe CHATGPT https://chatgpt.com/share/67211d46-7604-8012-96e2-000699db6bdc  */



function App() {
  const location = useLocation();

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname + location.search });
  }, [location]);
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
          <Route path="/plattformbauweise" element={<Plattformbauweise />} />
          <Route path="/modularebauweise" element={<Modularebauweise />} />
          <Route path="/elementiertebauweise" element={<Elementiertebauweise />} />
          <Route path="/baukonzepte" element={<Baukonzepte />} />
          <Route path="/gallerie" element={<Gallerie />} />
          <Route path="/sanierung" element={<Sanierung />} />
          <Route path="/novivu" element={<Novivu />} />
          <Route path="/werteschaffen" element={<WerteSchaffen/>} />
          <Route path="/imaufbau" element={<ImAufbau />} />
          <Route path="/moebel" element={<Moebel />} />
          <Route path="/blog/1" element={<Blog1 />} />
          <Route path="/blog/2" element={<Blog2 />} />
          <Route path="/blog/3" element={<Blog3 />} />


        </Routes>
      </Container>
    </>
  )
}

export default App
