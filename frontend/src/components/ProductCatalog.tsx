import { ProductCategory } from '../../../shared/types'
import type { Product } from '../../../shared/types'
import ProductCard from './ProductCard'
import { useState, useEffect } from 'react'
import ProductForm from './ProductForm'
export default function ProductCatalog() {

    const [products, setProducts] = useState<Product[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>("funcemina")
    const [authToken, setAuthToken] = useState<string>("")
    useEffect(() => {
        fetchProducts();
        
        register()
        login();
    }, [])

    async function fetchProducts() {
        try {
            const response = await fetch("/api/products")
            if (!response.ok) {
                throw new Error(`Error: ${response.status}`)
            }
            const data = await response.json() as Product[]
            setProducts(data)
            setError(null)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro desconhecido")
        }
        finally {
            setIsLoading(false)
        }

    }
    async function register() {
        try {

            const response = await fetch('/auth/register', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: "Professor Web",
                    email: "professor@bookstore.com",
                    password: "senha_secreta_ebk",
                    role: "admin",
                })
            })

        } catch (error: any) {
            console.error("Error de ligação com o servidor", error.message)
        }
    }
    async function login() {
        try {
            const response = await fetch('/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(
                    {
                        email: "professor@bookstore.com",
                        password: "senha_secreta_ebk"
                    }
                )
            })
            const loginData = await response.json()
            if (loginData.ok) {
                console.log("Login efetuado com sucesso")
                setAuthToken(loginData.token)
            } else {
                console.error("Falha")
            }
        } catch (error: any) {
            console.error("[Dev Check] Erro de ligação de segurança:", error.message);

        }
    }

    async function onAddProduct(newProduct: Omit<Product, 'id'>) {
        const response = await fetch("/api/products", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ${authToken}'
            },
            body: JSON.stringify(newProduct)
        })

        if (!response.ok) {
            const body = await response.json().catch(() => null)
            throw new Error(body?.message ?? `Erro: ${response.status}`);
        }

        await fetchProducts()
    }

    const categoryOptions = Object.values(ProductCategory).filter(v => !isNaN(Number(v))) as number[]

    const [searchTerm, setSearchTerm] = useState<string>("")
    console.log(searchTerm)
    const [selectedCategory, setSelectedCategory] = useState("ALL")

    return (
        <>
            {isLoading && <h1>" A carregar o catálogo de livros
                ..." </h1>}

            {error &&
                (<section>
                    <button onClick={fetchProducts}>Tentar novamente </button>
                </section>)
            }
            {
                !isLoading && !error && <section style={{ backgroundColor: "#f0fdfa", minHeight: "100vh", padding: "32px" }}>
                    <h1 style={{
                        margin: "0 0 24px 0",
                        fontSize: "1.5rem",
                        color: "#134e4a",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        borderBottom: "2px solid #0d9488",
                        paddingBottom: "12px",
                        display: "inline-block",
                    }}>
                        Catálogo
                    </h1>
                    <ProductForm onAddProduct={onAddProduct} />
                    <section style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                        <label style={{ color: "#134e4a", fontWeight: 600, letterSpacing: "0.04em" }}> Produto desejado: </label>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            style={{
                                backgroundColor: "#f0fdfa",
                                color: "#134e4a",
                                border: "1px solid #0d9488",
                                borderRadius: "6px",
                                padding: "6px 12px",
                                outline: "none",
                            }}
                        />
                    </section>

                    <section style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                        <label style={{ color: "#134e4a", fontWeight: 600, letterSpacing: "0.04em" }}>Categorias:</label>
                        <select
                            value={selectedCategory}
                            onChange={e => setSelectedCategory(e.target.value)}
                            style={{
                                backgroundColor: "#f0fdfa",
                                color: "#134e4a",
                                border: "1px solid #0d9488",
                                borderRadius: "6px",
                                padding: "6px 12px",
                                outline: "none",
                            }}
                        >
                            <option value="ALL">Todas</option>
                            {categoryOptions.map(p => (
                                <option key={p} value={p}>{ProductCategory[p]}</option>
                            ))}
                        </select>
                    </section>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "20px",
                    }}>
                        {products.filter(p => {
                            const matchCategory = selectedCategory === "ALL" || p.category === Number(selectedCategory)
                            return matchCategory && p.name.toLowerCase().includes(searchTerm)
                        })
                            .map((p) => (
                                <ProductCard key={p.id} {...p} />
                            ))}
                    </div>
                </section>


            }
        </>)
}