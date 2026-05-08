import ProductCard from "@/components/ProductCard";

export default function Home() {
const products = [
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "iPhone 15 Pro",
        "image": "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_pro.png",
        "category": "Smartphones",
        "description": "Apple smartphone with A17 Pro chip, titanium design, and advanced camera system",
        "newPrice": "999",
        "oldPrice": "1099",
        "id": "1"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "Samsung Galaxy S24 Ultra",
        "image": "https://i5.walmartimages.com/asr/b76f9a22-ecce-4242-9e0b-ba9e622e0822.0aeb855fbecaa384d3d8f7fc2da5eb4d.jpeg",
        "category": "Smartphones",
        "description": "Samsung flagship phone featuring Snapdragon 8 Gen 3, S Pen, and 200MP camera",
        "newPrice": "1199",
        "oldPrice": "1299",
        "id": "2"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "Sony WH-1000XM5",
        "image": "https://sony.scene7.com/is/image/sonyglobalsolutions/360-RA-category-icon-20221202?$S7Product$&fmt=png-alpha",
        "category": "Headphones",
        "description": "Wireless noise-canceling headphones with industry-leading sound quality",
        "newPrice": "349",
        "oldPrice": "399",
        "id": "3"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "Dell XPS 13",
        "image": "https://i5.walmartimages.com/seo/Dell-XPS-13-Plus-13-4-Touchscreen-Notebook-Full-HD-1920-x-1200-Intel-Core-i7-12th-Gen-i7-1260P-Dodeca-core-12-Core-16-GB-Total-RAM-512-SSD-Platinum_8127a18d-6a1d-4459-a9d6-05a7738c9894.8781daccb52c6abe3f5869e8f24d03e9.jpeg",
        "category": "Laptops",
        "description": "Ultra-portable laptop with InfinityEdge display and Intel Core processors",
        "newPrice": "999",
        "oldPrice": "1199",
        "id": "4"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "Nike Air Force 1 '07",
        "image": "https://www.impulse.bo/pub/media/catalog/product/cache/df95ea29428d199c7235258847d8b822/n/i/nike-air-force-1-07-white-black-ct2302-100.jpg",
        "category": "Shoes",
        "description": "Classic Nike sneakers with durable leather and iconic design",
        "newPrice": "110",
        "oldPrice": "130",
        "id": "5"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "Adidas Ultraboost 22",
        "image": "https://i.ytimg.com/vi/cn22StdauXk/maxresdefault.jpg",
        "category": "Shoes",
        "description": "High-performance running shoes with responsive Boost cushioning",
        "newPrice": "180",
        "oldPrice": "200",
        "id": "6"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "Apple MacBook Air M2",
        "image": "https://i.blogs.es/ae42e3/macbook-air-colores/450_1000.jpeg",
        "category": "Laptops",
        "description": "Lightweight laptop powered by Apple M2 chip with all-day battery life",
        "newPrice": "1099",
        "oldPrice": "1199",
        "id": "7"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "PlayStation 5",
        "image": "https://www.tiendaamiga.com.bo/media/catalog/product/cache/deb88dadd509903c96aaa309d3e790dc/p/l/play-5-en-bolivia.jpg",
        "category": "Gaming Consoles",
        "description": "Sony next-gen gaming console with ultra-fast SSD and immersive graphics",
        "newPrice": "499",
        "oldPrice": "549",
        "id": "8"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "Logitech MX Master 3S",
        "image": "https://sysbol.com/2522/mouse-logitech-mx-master-3s.jpg",
        "category": "Accessories",
        "description": "Advanced wireless mouse designed for productivity and precision",
        "newPrice": "99",
        "oldPrice": "119",
        "id": "9"
    },
    {
        "createdAt": "2026-04-16T19:28:17.125Z",
        "title": "Canon EOS R6",
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Canon_R6_und_RF_85_2%2C0-8065.jpg",
        "category": "Cameras",
        "description": "Full-frame mirrorless camera with high-speed shooting and 4K video",
        "newPrice": "1999",
        "oldPrice": "2299",
        "id": "10"
    }
]
  return (
    <div>
      <main className="main">
        {products.map(product => <ProductCard product={product} key={product.id}/>)}
      </main>
    </div>
  );
}
