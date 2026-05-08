import '@/components/ProductDetails.css'

const ProductDetails = ({category, title, description}:productDetails) => {
  return (
    <div>
        <h3 className='categoria'>{category}</h3>
        <h2 className='titulo'>{title}s</h2>
        <p className='detalle'>{description}</p>
    </div>
  )
}

export default ProductDetails