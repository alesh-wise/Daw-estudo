
interface ProductCardProps {
    name: string,
    stock: number,
    price: number,
    supplier: string,
    description?: string| undefined,
    onAddToCart?: () => void
}

export default function ProductCard(props: ProductCardProps) {
    return (
        <article
            style={{
                backgroundColor: "#fffde7",
                border: "1px solid #fcd34d",
                borderRadius: "10px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                boxShadow: "0 2px 8px rgba(245,158,11,0.1)",
                transition: "border-color 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#f59e0b";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(245,158,11,0.25)";
            }}
            onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#fcd34d";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(245,158,11,0.1)";
            }}
        >
            <h2 style={{ margin: 0, fontSize: "1.1rem", color: "#78350f", fontWeight: 600 }}>
                {props.name}
            </h2>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#92400e" }}>
                {props.supplier}
            </p>
            {props.description && (
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#78716c", lineHeight: 1.4 }}>
                    {props.description}
                </p>
            )}
            <div style={{ marginTop: "auto", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "1.25rem", fontWeight: 700, color: "#b45309" }}>
                    {props.price.toFixed(2)} €
                </span>
                <span style={{
                    fontSize: "0.78rem",
                    color: props.stock > 0 ? "#4ade80" : "#f87171",
                    backgroundColor: props.stock > 0 ? "rgba(74,222,128,0.1)" : "rgba(248,113,113,0.1)",
                    border: `1px solid ${props.stock > 0 ? "rgba(74,222,128,0.3)" : "rgba(248,113,113,0.3)"}`,
                    borderRadius: "4px",
                    padding: "2px 8px",
                }}>
                    Stock: {props.stock}
                </span>
            </div>
            <button onClick = {props.onAddToCart}> Adicionar ao carrinho </button>
        </article>
    )
}