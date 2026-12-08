import Header from "./components/Header"
import NavBar from './components/Navbar'
import Footer from './components/Footer'
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AdminPage from './pages/AdminPage'
import CatalogPage from './pages/CatalogPage'
import LoginPage from './pages/LoginPage'
import ProductPage from './pages/ProductPage'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
    const [cartCount, setCartCount] = useState<number>(0)
    const [authToken, setAuthToken] = useState<string | null>(() => (localStorage.getItem('my_jwt')))
    const [isAuth, setIsAuth] = useState<boolean>(authToken ? true : false)

    function onLogout() {
        setAuthToken("")
        setIsAuth(false)
        localStorage.removeItem('my_jwt')
    }   

    function onLogin(token: string) {
        setAuthToken(token)
        localStorage.setItem('my_jwt', token)
        setIsAuth(true)
    }

    function addToCart() {
        setCartCount((p) => (p+1))
    }

    return (
        <>
            <BrowserRouter>
                <Header />
                <NavBar cartCount={cartCount} authToken={authToken} onlogout={onLogout} />
                <Routes>
                    <Route path="/" element={<CatalogPage addToCart={addToCart}/>} />
                    <Route path="/login" element={<LoginPage onLogin={onLogin} />} />
                    <Route path="/products/:id" element={<ProductPage />} />
                    <Route path="/admin" element={
                        <ProtectedRoute isAuth={isAuth} authToken={authToken}>
                            <AdminPage authToken={authToken}/>
                        </ProtectedRoute>
                    } />
                </Routes>
                <Footer />
            </BrowserRouter>
        </>
    )
}