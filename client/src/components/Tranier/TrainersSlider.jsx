import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import Container from "../Container/Container";
import SectionTitle from "../SectionTitle/SectionTitle";
import TrainerCard from "./TrainerCard";
import { trainers } from "../../Data/trainersData";

const TrainersSlider = () => {
      const swiperRef = useRef(null); // holds the Swiper so our arrow buttons can control it

  // Shared style for both arrow buttons
  const arrowClass =
    "absolute top-[42%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-sm text-white backdrop-blur-md transition-colors hover:bg-brand md:h-12 md:w-12";

    return (
         <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionTitle
          label="Our Team"
          title="World Class"
          highlight="Trainers"
          text="Meet the coaches who will push you, guide you and celebrate your wins."
        />

        <div className="relative">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24} // gap between cards in pixels
            slidesPerView={1} // mobile: 1 card
            breakpoints={{
              640: { slidesPerView: 2 }, // tablet: 2 cards
              1024: { slidesPerView: 3 }, // laptop: 3 cards
              1280: { slidesPerView: 4 }, // large screen: 4 cards
            }}
            rewind={true} // after the last card, go back to the first
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            style={{ "--swiper-pagination-color": "#ff5a1f" }}
            className="pb-12" // space at the bottom for the dots
          >
            {trainers.map((trainer) => (
              <SwiperSlide key={trainer.id}>
                <TrainerCard trainer={trainer} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Arrow buttons on both sides */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className={`${arrowClass} left-2 xl:-left-5`}
            aria-label="Previous trainers"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className={`${arrowClass} right-2 xl:-right-5`}
            aria-label="Next trainers"
          >
            <FaChevronRight />
          </button>
        </div>
      </Container>
    </section>
    );
};

export default TrainersSlider;