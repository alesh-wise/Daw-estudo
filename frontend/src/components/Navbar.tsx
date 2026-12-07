interface NavBarProps {
    cartCount: number
}

export default function NavBar( props: NavBarProps) {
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
            backgroundColor: "#fde68a",
            borderBottom: "1px solid #fcd34d",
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
                                    color: "#92400e",
                                    textDecoration: "none",
                                    fontSize: "0.95rem",
                                    fontWeight: 500,
                                    letterSpacing: "0.03em",
                                    borderBottom: "2px solid transparent",
                                    transition: "color 0.2s, border-color 0.2s",
                                }}
                                onMouseEnter={e => {
                                    (e.currentTarget as HTMLAnchorElement).style.color = "#78350f";
                                    (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "#f59e0b";
                                }}
                                onMouseLeave={e => {
                                    (e.currentTarget as HTMLAnchorElement).style.color = "#92400e";
                                    (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = "transparent";
                                }}
                            >
                                {link.label === "Catálogo" ? `${link.label} (${props.cartCount})` : link.label}
                            </a>
                        </li>
                    ))
                }
            </ul>
        </nav>
    )
}