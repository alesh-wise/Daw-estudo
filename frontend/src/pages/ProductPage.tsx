import type { Product } from '../../../shared/types'
import { ProductCategory } from '../../../shared/types'
import { useState, useEffect,  } from 'react'
import { useParams, Link} from 'react-router-dom'
export default function ProductPage() {
    const {id} = useParams()
    const [product, setProduct] = useState<Product>();
    const [isLoading, setIsLoading] = useState<boolean>(true)

    async function fetchProduct() {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/products/${id}`);

      if (!response.ok) {
        throw new Error(
          `Produto com ID "${id}" não encontradoE (${response.status})`,
        );
      }

      const productWanted = (await response.json()) as Product;
      setProduct(productWanted);
    } catch (error) {
        alert(error instanceof Error ? error.message: "Desconhecido")
    } finally {
      setIsLoading(false);
    }
  }

    useEffect(() => {
        fetchProduct()
    }, [id]);

    if(isLoading) return (
      <h3>A carregar pagina do produto...</h3>
    )

     if(!isLoading && product )return(
         <article>
      {/* Link para navegação SPA sem recarregamento de página */}
      <Link to="/">Voltar ao Catálogo</Link>
      <h1>{product.name}</h1>
      <p>
        <strong>Fornecedor:</strong> {product.supplier}
      </p>
      <div>
        <div>
          <span>Categoria</span>
          <strong>{ProductCategory[product.category]}</strong>
        </div>
        <div>
          <span>Preço</span>
          <strong>{product.price.toFixed(2)}€</strong>
        </div>
        <div>
          <span>Stock Disponível</span>
          <strong>
            {product.stock > 0 ? `${product.stock} unidades` : "Esgotado"}
          </strong>
        </div>
      </div>
      {product.description && (
        <div>
          <h3>Descrição</h3>
          <p>{product.description}</p>
        </div>
      )}
      
      
    </article>

    )
}