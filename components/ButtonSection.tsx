import '@/components/ButtonSection.css'
import Image from "next/image"

const ButtonSection = () => {
const imagenCarrito = "/icon-cart.svg";
  return (
    <button className='boton'>
        <Image src={imagenCarrito} alt="cp" width={15} height={15}/>
        <span className='texto'>Add to Cart</span>
    </button>
  )
}

export default ButtonSection