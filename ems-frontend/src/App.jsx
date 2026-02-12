import './App.css'
import { FooterComponent } from './Component/FooterComponent'
import ListEmployeeComponent from './Component/ListEmployeeComponent'
import HeaderComponent from "./Component/HeaderComponent";
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmployeeComponent from './Component/EmployeeComponent';

function App() {
  return (
    <BrowserRouter basename="/full-stack-project-front-end">
      <div className="app-layout">

        <HeaderComponent />

        <div className="content">
          <Routes>
            <Route path='/' element={<ListEmployeeComponent />} />
            <Route path='/employees' element={<ListEmployeeComponent />} />
            <Route path='/add-employee' element={<EmployeeComponent />} />
            <Route path='/update-employee/:id' element={<EmployeeComponent />} />
          </Routes>
        </div>

        <FooterComponent />

      </div>
    </BrowserRouter>
  )
}

export default App
