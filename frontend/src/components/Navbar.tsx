import { Link } from 'react-router-dom'

interface NavBarProps {
    cartCount: number,
    authToken: string | null,
    onlogout: () => void
}

export default function NavBar(props: NavBarProps) {
    return (
        <nav>
            <Link to="/"> Catálogo </Link>
            <span> Carrinho ({props.cartCount})</span>
            {props.authToken ? (<>
                <Link to="/admin">Painel Admin
                </Link>
                <button onClick={props.onlogout}> Logout</button></>
            ) : (
                <Link to="/login">Iniciar sessão</Link>
            )}
        </nav>
    )
}