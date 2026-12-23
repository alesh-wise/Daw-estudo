import ProductForm from '../components/ProductForm'
import type { Product } from '../../../shared/types'

interface AdminPageprops{
    authToken: string | null
}

export default function AdminPage(props: AdminPageprops) {
        async function onAddProduct(newProduct: Omit<Product, 'id'>) {
            const response = await fetch("/api/products", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${props.authToken}`
                },
                body: JSON.stringify(newProduct)
            })
    
            if (!response.ok) {
                const body = await response.json().catch(() => null)
                throw new Error(body?.message ?? `Erro: ${response.status}`);
            }
    
        }
 return(<ProductForm onAddProduct={onAddProduct}/>)

}