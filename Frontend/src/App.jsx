// import { Routes, Route } from 'react-router';
import './App.css'

import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home';
import ContactUs from './pages/ContactUs';
import Services from './pages/Services';
import Orders from './pages/Orders';
import Shopping from './pages/Shopping';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import DetailsShop from './pages/DetailsShop'
import FoodSales from './pages/FoodSales';
import { Routes, Route } from 'react-router';
import Reservation from './pages/Reservation';
import Products from './pages/Products';
import Inputs from './pages/Inputs';

const App = () => {
    return (
        <>
            
            <MainLayout>
                <Routes>
                    <Route path='/' element={<Home/>} />
                    <Route path='/home' element={<Home/>} />
                    <Route path='/contactanos' element={<ContactUs/>}></Route>
                    <Route path='/servicios' element={<Services/>}></Route>
                    <Route path='/compras' element={<Shopping/>}></Route>
                    <Route path='/pedidos' element={<Orders/>}></Route>
                    <Route path='/dashboard' element={<Dashboard/>}></Route>
                    <Route path='/usuarios' element={<Users></Users>}></Route>
                    <Route path='/ventas' element={<FoodSales/>}></Route>
                    <Route path='/details' element={<DetailsShop/>}></Route>
                    <Route path='/insumos' element={<Inputs/>}></Route>
                    <Route path='/reservas' element={<Reservation/>}></Route>
                    <Route path='/productos' element={<Products/>}></Route>
                </Routes>
            </MainLayout>
        </>
    )
}

export default App;
