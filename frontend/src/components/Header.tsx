import logo from "../logo.jpg"

export default function Header() {
    return (
        <header style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            padding: "16px 32px",
            backgroundColor: "#fef3c7",
            borderBottom: "2px solid #f59e0b",
            boxShadow: "0 2px 8px rgba(245,158,11,0.15)",
        }}>
            <img src={logo} alt="logo" width={60} height={60}
                style={{ borderRadius: "50%", border: "2px solid #f59e0b" }} />
            <h1 style={{
                margin: 0,
                fontSize: "1.75rem",
                color: "#78350f",
                letterSpacing: "0.05em",
            }}>Product Store!</h1>
        </header>
    )
}