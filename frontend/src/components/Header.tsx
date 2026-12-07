import logo from "../logo.jpg"

export default function Header() {
    return (
        <header style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            padding: "16px 32px",
            backgroundColor: "#ccfbf1",
            borderBottom: "2px solid #0d9488",
            boxShadow: "0 2px 8px rgba(13,148,136,0.15)",
        }}>
            <img src={logo} alt="logo" width={60} height={60}
                style={{ borderRadius: "50%", border: "2px solid #0d9488" }} />
            <h1 style={{
                margin: 0,
                fontSize: "1.75rem",
                color: "#134e4a",
                letterSpacing: "0.05em",
            }}>Product Store!</h1>
        </header>
    )
}