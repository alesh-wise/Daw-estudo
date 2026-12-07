export default function Footer() {
    const links = [
        { label: "Catálogo", href: "#catalogo" },
        { label: "Carrinho", href: "#carrinho" },
        { label: "Login", href: "#login" },
    ]

    return (
        <footer style={{
            backgroundColor: "#fef3c7",
            borderTop: "2px solid #f59e0b",
            padding: "40px 32px 20px",
            marginTop: "auto",
            color: "#92400e",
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
                    <h3 style={{ color: "#78350f", margin: "0 0 12px", fontSize: "1.1rem", letterSpacing: "0.05em" }}>
                        Product Store
                    </h3>
                    <p style={{ margin: 0, fontSize: "0.875rem", lineHeight: "1.6", maxWidth: "260px" }}>
                        A sua loja de produtos favorita. Qualidade e variedade em um só lugar.
                    </p>
                </div>

                <div>
                    <h3 style={{ color: "#78350f", margin: "0 0 12px", fontSize: "1.1rem", letterSpacing: "0.05em" }}>
                        Navegação
                    </h3>
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                        {links.map(link => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    style={{ color: "#92400e", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#78350f"}
                                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "#92400e"}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 style={{ color: "#78350f", margin: "0 0 12px", fontSize: "1.1rem", letterSpacing: "0.05em" }}>
                        Contacto
                    </h3>
                    <p style={{ margin: "0 0 6px", fontSize: "0.875rem" }}>📧 store@example.com</p>
                    <p style={{ margin: 0, fontSize: "0.875rem" }}>📍 Lisboa, Portugal</p>
                </div>
            </div>

            <div style={{
                borderTop: "1px solid #fcd34d",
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
                color: "#b45309",
            }}>
                <span>© {new Date().getFullYear()} Product Store. Todos os direitos reservados.</span>
                <span>Made by <strong style={{ color: "#92400e" }}>Alesh</strong></span>
            </div>
        </footer>
    )
}
