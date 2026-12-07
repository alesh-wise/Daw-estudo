import { ProductCategory } from '../../../shared/types'
import type { Product } from '../../../shared/types'
import ProductCard from './ProductCard'
import { useState } from 'react'
import ProductForm from './ProductForm'
export default function ProductCatalog() {


    const [mockProducts, setMockProducts] = useState<Product[]>([
        {
            id: "1",
            name: "Vinho Tinto Alentejano",
            price: 12.99,
            stock: 50,
            supplier: "Herdade do Esporão",
            category: ProductCategory.Alcoholic,
            description: "Vinho tinto encorpado da região do Alentejo"
        },
        {
            id: "2",
            name: "Sumo de Laranja Natural",
            price: 2.49,
            stock: 120,
            supplier: "Compal",
            category: ProductCategory.NonAlcoholic,
            description: "Sumo de laranja 100% natural sem açúcar adicionado"
        },
        {
            id: "3",
            name: "Morangos Frescos 500g",
            price: 3.99,
            stock: 30,
            supplier: "Quinta da Fruta",
            category: ProductCategory.Fresh,
            description: "Morangos frescos colhidos diariamente"
        },
        {
            id: "4",
            name: "Pizza Margherita Congelada",
            price: 4.49,
            stock: 80,
            supplier: "Dr. Oetker",
            category: ProductCategory.Frozen,
            description: "Pizza italiana com molho de tomate e mozzarella"
        },
        {
            id: "5",
            name: "Azeite Extra Virgem 750ml",
            price: 8.75,
            stock: 60,
            supplier: "Gallo",
            category: ProductCategory.Pantry,
            description: "Azeite extra virgem de alta qualidade"
        },
        {
            id: "6",
            name: "Lasanha Bolonhesa Pronta",
            price: 6.99,
            stock: 40,
            supplier: "ChefReady",
            category: ProductCategory.PrePreparedMeals,
            description: "Lasanha bolonhesa pronta a aquecer em 5 minutos"
        },
    ])

    function onAddProduct(newProduct: Omit<Product, 'id'>) {
        setMockProducts(prev => [...prev, { ...newProduct, id: `pdt-${Date.now()}` }])
    }

    const categoryOptions = Object.values(ProductCategory).filter(v => !isNaN(Number(v))) as number[]

    const [searchTerm, setSearchTerm] = useState<string>("")
    console.log(searchTerm)
    const [selectedCategory, setSelectedCategory] = useState("ALL")

    return (
        <section style={{ backgroundColor: "#fffbeb", minHeight: "100vh", padding: "32px" }}>
            <h1 style={{
                margin: "0 0 24px 0",
                fontSize: "1.5rem",
                color: "#78350f",
                fontWeight: 600,
                letterSpacing: "0.04em",
                borderBottom: "2px solid #f59e0b",
                paddingBottom: "12px",
                display: "inline-block",
            }}>
                Catálogo
            </h1>
            <ProductForm onAddProduct={onAddProduct}/>
            <section style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <label style={{ color: "#78350f", fontWeight: 600, letterSpacing: "0.04em" }}> Produto desejado: </label>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    style={{
                        backgroundColor: "#fefce8",
                        color: "#78350f",
                        border: "1px solid #f59e0b",
                        borderRadius: "6px",
                        padding: "6px 12px",
                        outline: "none",
                    }}
                />
            </section>

            <section style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <label style={{ color: "#78350f", fontWeight: 600, letterSpacing: "0.04em" }}>Categorias:</label>
                <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                    style={{
                        backgroundColor: "#fefce8",
                        color: "#78350f",
                        border: "1px solid #f59e0b",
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
                {mockProducts.filter(p => {
                    const matchCategory = selectedCategory === "ALL" || p.category === Number(selectedCategory)
                    return matchCategory &&  p.name.toLowerCase().includes(searchTerm)
                })
                    .map((p) => (
                        <ProductCard key={p.id} {...p} />
                    ))}
            </div>
        </section>
    )
}