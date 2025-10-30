import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactUsPage';
import AboutUsPage from './pages/AboutUsPage';

function App() {

  return (
    <>
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path='/' element = {<HomePage/>}/>
          <Route path='/contact' element = {<ContactPage/>}/>
          <Route path='/about' element = {<AboutUsPage/>}/>
        </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
