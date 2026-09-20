// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { BannerLists } from "../../utils";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

const colors = ["bg-gray-500", "bg-red-500", "bg-blue-500"];

const HeroBanner = () => {
  return (
    <div className="py-2 rounded-md">
      <Swiper
        grabCursor={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        navigation={true}
        modules={[Pagination, Navigation, Autoplay]}
        pagination={{
          clickable: true,
        }}
        slidesPerView={1}
      >
        {BannerLists.map((banner, i) => (
          <SwiperSlide key={banner.id}>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 w-full text-3xl text-white h-[500px] rounded-md ${colors[i]}`}
            >
              <div className="hidden sm:flex flex-col items-center justify-center h-full gap-3">
                <p className="text-4xl font-bold">{banner.title}</p>
                <p className="text-2xl font-medium">{banner.subtitle}</p>
                <p className="text-lg font-normal">{banner.description}</p>
                <Link
                  to="/products"
                  className="bg-green-500 rounded-lg p-2 text-white cursor-pointer text-[18px] font-semibold hover:bg-green-600 transition-colors"
                >
                  Shop now!
                </Link>
              </div>
              <div className="flex justify-center items-center h-full">
                <img
                  width={600}
                  height={500}
                  src={banner.image}
                  alt={banner.title}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroBanner;
