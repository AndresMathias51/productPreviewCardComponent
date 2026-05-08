import Image from "next/image"
import ProductDetails from "@/components/ProductDetails";
import PriceSection from "@/components/PriceSection";
import ButtonSection from "@/components/ButtonSection";
import '@/components/ProductCard.css'

const ProductCard = ({product}: Props) => {
  return (
    <div className="productContainer">
      <div className="imageContainer">
        <Image
          className="productImage"
          src={product.image}
          alt={product.title}
          width={300}
          height={300}
        />
      </div>
      <div className="descripcion">
        <ProductDetails category={product.category} title={product.title} description={product.description}/>
        <PriceSection newPrice={product.newPrice} oldPrice={product.oldPrice}/>
        <ButtonSection/>
      </div>
    </div>
  )
}

export default ProductCard