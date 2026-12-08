import { Navigate } from 'react-router-dom'
interface ProtectedRouteprops {
    authToken: string | null,
    isAuth: boolean
    children: React.ReactNode
}

export default function ProtectedRoute(props: ProtectedRouteprops) {
if (!props.isAuth || !props.authToken) 
    return(
    <Navigate to="/login" replace/>)
return(
    <>{props.children}</>
)
}