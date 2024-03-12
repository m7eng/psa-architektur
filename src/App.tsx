import Message from './Message'
import './App.css'
import { Container } from 'react-bootstrap'
import { Routes, Route } from 'react-router-dom'
import Home from './Home'
function App() {
  return (
    <>
      <Container fluid>
        <Routes>
            <Route path="/" element={ <Message />} />
            <Route path="/home" element={<Home />} />
          </Routes>
      </Container>
    </>
  )
}

export default App
