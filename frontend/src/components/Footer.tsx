export default function Footer() {
    const links = [
        { label: "Catálogo", href: "#catalogo" },
        { label: "Carrinho", href: "#carrinho" },
        { label: "Login", href: "#login" },
    ]

    return (
        <footer style={{
            backgroundColor: "#ccfbf1",
            borderTop: "2px solid #0d9488",
            padding: "40px 32px 20px",
            marginTop: "auto",
            color: "#115e59",
        }}>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "32px",
                maxWidth: "1200px",
                margin: "0 auto",
            }}>
                <div>
                    <h3 style={{ color: "#134e4a", margin: "0 0 12px", fontSize: "1.1rem", letterSpacing: "0.05em" }}>
                        Product Store
                    </h3>
                    <p style={{ margin: 0, fontSize: "0.875rem", lineHeight: "1.6", maxWidth: "260px" }}>
                        A sua loja de produtos favorita. Qualidade e variedade em um só lugar.
                    </p>
                </div>

                <div>
                    <h3 style={{ color: "#134e4a", margin: "0 0 12px", fontSize: "1.1rem", letterSpacing: "0.05em" }}>
                        Navegação
                    </h3>
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                        {links.map(link => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    style={{ color: "#115e59", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#134e4a"}
                                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "#115e59"}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 style={{ color: "#134e4a", margin: "0 0 12px", fontSize: "1.1rem", letterSpacing: "0.05em" }}>
                        Contacto
                    </h3>
                    <p style={{ margin: "0 0 6px", fontSize: "0.875rem" }}>📧 store@example.com</p>
                    <p style={{ margin: 0, fontSize: "0.875rem" }}>📍 Lisboa, Portugal</p>
                </div>
            </div>

            <div style={{
                borderTop: "1px solid #5eead4",
                marginTop: "32px",
                paddingTop: "16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
                maxWidth: "1200px",
                margin: "32px auto 0",
                fontSize: "0.8rem",
                color: "#0f766e",
            }}>
                <span>© {new Date().getFullYear()} Product Store. Todos os direitos reservados.</span>
                <span>Made by <strong style={{ color: "#115e59" }}>Alesh</strong></span>
            </div>
        </footer>
    )
}
