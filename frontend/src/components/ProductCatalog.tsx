import { ProductCategory } from '../../../shared/types'
import type { Product } from '../../../shared/types'
import ProductCard from './ProductCard'
export default function ProductCatalog() {

    const mockProducts: Product[] = [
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
    ]
 
    return (
        <section style={{ backgroundColor: "#13131f", minHeight: "100vh", padding: "32px" }}>
            <h1 style={{
                margin: "0 0 24px 0",
                fontSize: "1.5rem",
                color: "#f1f5f9",
                fontWeight: 600,
                letterSpacing: "0.04em",
                borderBottom: "2px solid #7c3aed",
                paddingBottom: "12px",
                display: "inline-block",
            }}>
                Catálogo
            </h1>
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "20px",
            }}>
                {mockProducts.map((p) => (
                    <ProductCard key={p.id} {...p} />
                ))}
            </div>
        </section>
    )
}