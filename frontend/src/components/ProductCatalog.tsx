import { ProductCategory } from '../../../shared/types'
import type { Product } from '../../../shared/types'
import ProductCard from './ProductCard'
import { useState, useEffect } from 'react'
interface ProductCatalogprops {
    addToCart: () => void
}
export default function ProductCatalog(props: ProductCatalogprops) {

    const [products, setProducts] = useState<Product[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>()
 useEffect(() => {
        fetchProducts();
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
   


    const categoryOptions = Object.values(ProductCategory).filter(v => !isNaN(Number(v))) as number[]

    const [searchTerm, setSearchTerm] = useState<string>("")
    const [selectedCategory, setSelectedCategory] = useState("ALL")

    return (
        <>
            {isLoading && <h1>" A carregar o catálogo de produtos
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
                            return matchCategory && p.name.toLowerCase().includes(searchTerm.toLowerCase())
                        })
                            .map((p) => (
                                <ProductCard key={p.id} {...p} onAddToCart= {props.addToCart}/>
                            ))}
                    </div>
                </section>


            }
        </>)
}