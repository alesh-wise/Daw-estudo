import logo from "../logo.jpg"

export default function Header() {
    return (
        <header style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            padding: "16px 32px",
            backgroundColor: "#1e1e2e",
            borderBottom: "2px solid #7c3aed",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
        }}>
            <img src={logo} alt="logo" width={60} height={60}
                style={{ borderRadius: "50%", border: "2px solid #7c3aed" }} />
            <h1 style={{
                margin: 0,
                fontSize: "1.75rem",
                color: "#f1f5f9",
                letterSpacing: "0.05em",
            }}>Product Store!</h1>
        </header>
    )
}