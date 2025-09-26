
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Registration } from './pages/Registration/Registration'
import Product from './pages/Product/Product'
import { Login } from './pages/Login/Login'

function App() {

  return (
    <div className='Hero'>
      <div className="Main">
        <BrowserRouter>
          <Routes>
            <Route path='/registration' element={<Registration />}/>
            <Route path='login' element={<Login/>}/>
            <Route path='/' element={<Product/>}/>
          </Routes>
        </BrowserRouter>
      </div>
    </div>
  )
}

export default App
