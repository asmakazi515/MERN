
import React from 'react'
import Header from './components/Header';
import Gallery from './components/Gallery';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    // <div>
    //   <h1 style={{color:"red", backgroundColor:"yellow"}}> App Component</h1>
    //   <p>Hello</p>
    // </div>
    <>
    {/* <Header/>
    <Home/>
    <Gallery/>
    <About/>
    <Contact/>
    <Footer/> */}

    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/> 
        <Route path='about/' element={<About/>}/> 
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App;