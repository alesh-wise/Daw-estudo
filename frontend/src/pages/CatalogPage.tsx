import ProductCatalog from '../components/ProductCatalog'

interface CatalogPageprops{
    addToCart: () => void
}

export default function CatalogPage(props: CatalogPageprops) {
    return (<ProductCatalog addToCart={props.addToCart}/>)
}