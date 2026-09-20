import { FaBoxOpen, FaHome, FaShoppingCart, FaStore, FaThList } from "react-icons/fa"

export const BannerLists = [
    {
    id: 1,
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&auto=format&fit=crop",
    title: "Home Comfort",
    subtitle: "Living Room",
    description: "Upgrade your space with cozy and stylish sofas",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop",
    title: "Entertainment Hub",
    subtitle: "Smart TV",
    description: "Experience the latest in home entertainment",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=800&auto=format&fit=crop",
    title: "Playful Picks",
    subtitle: "Kids' Clothing",
    description: "Bright and fun styles for kids, up to 20% off",
}
]


export const adminNavigation = [
  {
    id: 1,
    name: "Dashboard",
    href: "/admin",
    icon: FaHome,
    current: true
  },
  {
    id: 2,
    name: "Products",
    href: "/admin/products",
    icon: FaBoxOpen,
    current: false
  },
  {
    id: 3,
    name: "Categories",
    href: "/admin/categories",
    icon: FaThList,
    current: false
  },
  {
    id: 4,
    name: "Sellers",
    href: "/admin/sellers",
    icon: FaStore,
    current: false
  },
  {
    id: 5,
    name: "Orders",
    href: "/admin/orders",
    icon: FaShoppingCart,
    current: false
  }

]