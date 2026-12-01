
interface ProductCardProps {
    name: string,
    stock: number,
    price: number,
    supplier: string,
    description?: string
}

export default function ProductCard(props: ProductCardProps) {
    return (
        <article
            style={{
                backgroundColor: "#1e1e2e",
                border: "1px solid #3b1f6e",
                borderRadius: "10px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                transition: "border-color 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#7c3aed";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(124,58,237,0.25)";
            }}
            onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "#3b1f6e";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)";
            }}
        >
            <h2 style={{ margin: 0, fontSize: "1.1rem", color: "#f1f5f9", fontWeight: 600 }}>
                {props.name}
            </h2>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "#c4b5fd" }}>
                {props.supplier}
            </p>
            {props.description && (
                <p style={{ margin: 0, fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.4 }}>
                    {props.description}
                </p>
            )}
            <div style={{ marginTop: "auto", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "1.25rem", fontWeight: 700, color: "#7c3aed" }}>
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
        </article>
    )
}