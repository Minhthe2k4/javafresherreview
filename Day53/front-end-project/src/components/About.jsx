import { products } from "../utils/about";
import ProductCard from "./shared/ProductCard";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-slate-800 text-4xl font-bold text-center mb-12">
        About Us
      </div>
      <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-5">
        <div className="w-full md:w-1/2 text-center md:text-left">
          <p className="text-lg mb-4">
            EmbarkX is a leading provider of innovative technology solutions,
            dedicated to helping businesses transform their digital presence and
            achieve sustainable growth. With a team of experienced professionals
            and a commitment to excellence, we deliver cutting-edge services
            tailored to meet the unique needs of our clients.
          </p>
        </div>
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <img
            className="w-full h-auto rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105"
            src="https://embarkx.com/sample/placeholder.png"
            alt="About us"
          />
        </div>
      </div>
      <div>
        <h1 className="text-slate-800 text-4xl font-bold text-center mb-12">
          Our products
        </h1>
        <p className="text-lg mb-4">
          We offer a comprehensive suite of technology solutions designed to
          empower businesses and drive measurable results. Our product portfolio
          includes:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
