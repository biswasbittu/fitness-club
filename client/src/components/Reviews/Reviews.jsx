import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import Container from "../Container/Container";
import SectionTitle from "../SectionTitle/SectionTitle";
import { reviews } from "../../Data/reviewsData";

function Reviews() {
  return (
    <section className="bg-surface-2 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionTitle
          label="Testimonials"
          title="What Our"
          highlight="Members Say"
          text="Real stories from people who trained with us."
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1} // mobile: 1 card
          breakpoints={{
            768: { slidesPerView: 2 }, // tablet: 2 cards
            1280: { slidesPerView: 3 }, // large screen: 3 cards
          }}
          rewind={true}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          style={{ "--swiper-pagination-color": "#ff5a1f" }}
          className="pb-12"
        >
          {reviews.map((review) => (
            // h-auto + h-full below make every card in a row the same height
            <SwiperSlide key={review.id} className="!h-auto">
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-surface p-6 sm:p-8">
                <FaQuoteLeft className="text-3xl text-brand/60" />

                <p className="mt-4 grow text-white/80">{review.text}</p>

                {/* Stars: filled orange up to the rating, grey for the rest */}
                <div className="mt-5 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={star <= review.rating ? "text-brand" : "text-white/20"}
                    />
                  ))}
                </div>

                {/* Person: small round photo + name + role */}
                <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-5">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="h-12 w-12 rounded-full border-2 border-brand object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{review.name}</h3>
                    <p className="text-sm text-white/60">{review.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}

export default Reviews;