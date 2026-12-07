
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
                backgroundColor: "#f0fdfa",
                border: "1px solid #5eead4",
                borderRadius: "10px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                boxShadow: "0 2px 8px rgba(13,148,136,0.1)",
                transition: "border-color 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#0d9488";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(13,148,136,0.25)";
            }}
            onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#5eead4";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(13,148,136,0.1)";
            }}
        >
            <h2 style={{ margin: 0, fontSize: "1.1rem", color: "#134e4a", fontWeight: 600 }}>
                {props.name}
            </h2>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#115e59" }}>
                {props.supplier}
            </p>
            {props.description && (
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#78716c", lineHeight: 1.4 }}>
                    {props.description}
                </p>
            )}
            <div style={{ marginTop: "auto", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "1.25rem", fontWeight: 700, color: "#0f766e" }}>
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