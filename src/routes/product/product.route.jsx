import Feature from "../../components/features/features.component"
import ProductDetails from "../../components/product-details/product-details.component"
import ProductInfo from "../../components/product-info/product-info.component"

const Product = () => {
    return (
        <section>
            <ProductInfo />
            <ProductDetails />
            <Feature />
        </section>
    )
}
export default Product