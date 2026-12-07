import Header from "./components/Header"
import NavBar from './components/Navbar'
import ProductCatalog from './components/ProductCatalog'
import Footer from './components/Footer'
import { useState } from 'react'
export default function App () {
    const [cartCount, setCartCount] = useState<number>(0)
    return (
        <>
        <Header/>
        <NavBar cartCount = {cartCount}/>
        <ProductCatalog/>
        <Footer/>
        </>
    )
}