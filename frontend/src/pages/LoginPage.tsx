import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Loginprops {
    onLogin: (token: string) => void
}
export default function LoginPage( props: Loginprops) {

    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const navigate = useNavigate()

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        try {

            e.preventDefault()

            if (!email.trim() || !password.trim()) {
                alert("Preencha os campos com valores válidos");
                return;
            }


            const response = await fetch("/api/auth/login", {
                method: 'POST',
                headers: { 'Content-type': 'application/json' },
                body: JSON.stringify({ email: email, password: password })
            })

            if (response.ok) {
                const loginData = await response.json()
                props.onLogin(loginData.token)
                navigate('/admin')
            }
            else {
                console.error("[Dev Check] Falha ao autenticar utilizador.");
            }
        }
        catch (err) {
            console.log(err instanceof Error ? err.message : "Erro desconhecido")
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Email: </label>
                <input type="text" value={email} onChange={
                    (e) => { setEmail(e.target.value) }
                }> </input>
            </div>
            <div>
                <label>Password: </label>
                <input type="password" value={password} onChange={
                    (e) => { setPassword(e.target.value) }
                }> </input>
            </div>
            <button type="submit"> Submeter</button>
        </form>
    )
}