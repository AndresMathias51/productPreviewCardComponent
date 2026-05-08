import '@/components/PriceSection.css'
const PriceSection = ({newPrice, oldPrice}: productPrices) => {
  return (
    <div className="priceSection">
        <span className="precioTotal">{`$${newPrice}`}</span>
        <span className="descuento">{`$${oldPrice}`}</span>
    </div>
  )
}

export default PriceSection