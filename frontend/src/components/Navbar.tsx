export default function NavBar() {
    interface NavLink {
        label: string,
        href: string
    }
    const links: NavLink[] = [
        { label: "Catálogo", href: "#catalogo" },
        { label: "Carrinho", href: "#carrinho" },
        { label: "Login", href: "#login" }
    ]
    return (
        <nav style={{
            backgroundColor: "#16162a",
            borderBottom: "1px solid #3b1f6e",
            padding: "0 32px",
        }}>
            <ul style={{
                display: "flex",
                listStyle: "none",
                margin: 0,
                padding: 0,
                gap: "4px",
            }}>
                {
                    links.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                style={{
                                    display: "block",
                                    padding: "12px 20px",
                                    color: "#c4b5fd",
                                    textDecoration: "none",
                                    fontSize: "0.95rem",
                                    fontWeight: 500,
                                    letterSpacing: "0.03em",
                                    borderBottom: "2px solid transparent",
                                    transition: "color 0.2s, border-color 0.2s",
                                }}
                                onMouseEnter={e => {
                                    (e.currentTarget as HTMLAnchorElement).style.color = "#f1f5f9";
                                    (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "#7c3aed";
                                }}
                                onMouseLeave={e => {
                                    (e.currentTarget as HTMLAnchorElement).style.color = "#c4b5fd";
                                    (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "transparent";
                                }}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))
                }
            </ul>
        </nav>
    )
}