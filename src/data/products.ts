export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  label?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Hộp 12 Bánh Cupcake",
    price: 32.00,
    image: "/img/shop/product-1.jpg",
    description: "Một tá bánh cupcake đặc trưng của chúng tôi, được nướng tươi mỗi ngày với những nguyên liệu tốt nhất.",
    category: "Cupcake",
    label: "Bán chạy"
  },
  {
    id: 2,
    name: "Bánh Cookies và Kem",
    price: 30.00,
    image: "/img/shop/product-2.jpg",
    description: "Bánh quy socola cổ điển được nghiền nát và trộn vào lớp kem vani mịn màng trên nền bánh socola đen.",
    category: "Cupcake",
    label: "Cupcake"
  },
  {
    id: 3,
    name: "Hộp Mini Không Gluten",
    price: 31.00,
    image: "/img/shop/product-3.jpg",
    description: "Đầy đủ hương vị, không có gluten. Một gói đa dạng các hương vị phổ biến nhất của chúng tôi ở kích thước mini.",
    category: "Cupcake",
    label: "Cupcake"
  },
  {
    id: 4,
    name: "Bánh Bột Quy",
    price: 25.00,
    image: "/img/shop/product-4.jpg",
    description: "Bánh vani với nhân bột bánh quy ẩn bên trong, phủ bên trên là lớp kem socola chip.",
    category: "Cupcake",
    label: "Cupcake"
  },
  {
    id: 5,
    name: "Bánh Vani Caramen Muối",
    price: 5.00,
    image: "/img/shop/product-5.jpg",
    description: "Bánh vani ngọt ngào phủ lớp caramen muối đậm đà và kem bơ nhẹ nhàng.",
    category: "Cupcake",
    label: "Cupcake"
  },
  {
    id: 6,
    name: "Bánh Socola Đức",
    price: 14.00,
    image: "/img/shop/product-6.jpg",
    description: "Bánh socola Đức truyền thống với lớp phủ dừa-hạt đào và ganache socola đậm đà.",
    category: "Cupcake",
    label: "Cupcake"
  },
  {
    id: 7,
    name: "Bánh Dulce De Leche",
    price: 32.00,
    image: "/img/shop/product-7.jpg",
    description: "Bánh nhân caramen mềm mại lấy cảm hứng từ truyền thống Mỹ Latinh, phủ bên trên là lớp xoáy dulce de leche.",
    category: "Cupcake",
    label: "Cupcake"
  },
  {
    id: 8,
    name: "Bánh Bùn Mississippi",
    price: 8.00,
    image: "/img/shop/product-8.jpg",
    description: "Bánh socola đen đậm đà với nhân kẹo dẻo dẻo và lớp phủ kem socola mềm.",
    category: "Cupcake",
    label: "Cupcake"
  },
  {
    id: 9,
    name: "Bánh Nhung Đỏ Hạnh Phúc",
    price: 28.00,
    image: "/img/shop/product-9.jpg",
    description: "Bánh nhung đỏ cổ điển với một chút cacao và lớp kem phô mai mịn màng đặc trưng của chúng tôi.",
    category: "Red Velvet",
    label: "Hot"
  },
  {
    id: 10,
    name: "Bánh Bơ Đường Delight",
    price: 15.00,
    image: "/img/shop/product-10.jpg",
    description: "Bánh xốp vị bơ đường đậm đà với lớp phủ hạt bơ đường giòn rụm.",
    category: "Butter",
    label: "Mới"
  },
  {
    id: 11,
    name: "Bánh Socola Ganache",
    price: 45.00,
    image: "/img/shop/product-11.jpg",
    description: "Bánh socola ba lớp phủ lớp ganache socola đen dày và mượt mà.",
    category: "Chocolate",
    label: "Bán chạy"
  },
  {
    id: 12,
    name: "Bánh Trái Cây Tổng Hợp",
    price: 22.00,
    image: "/img/shop/product-12.jpg",
    description: "Bánh vani nhẹ nhàng với nhân trái cây tươi theo mùa và kem tươi đánh bông.",
    category: "Fruit",
    label: "Sức khỏe"
  }
];
