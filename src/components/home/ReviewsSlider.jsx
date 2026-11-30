// src/components/home/ReviewsSlider.jsx
// One big review at a time on yellow. With one review it shows as a single
// quote; add more reviews in homeContent.js and it becomes a slider.

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { REVIEWS } from '../../data/homeContent';

const Review = ({ review }) => (
  <figure className="flex flex-col gap-8 md:flex-row md:items-start">
    <span
      className="flex h-28 w-28 flex-shrink-0 items-center justify-center rounded-[42%_58%_50%_50%] bg-white font-display text-7xl font-extrabold text-brand"
      aria-hidden="true"
    >
      “
    </span>
    <div className="flex flex-col gap-5">
      <blockquote className="font-display text-2xl leading-snug font-extrabold whitespace-pre-line md:text-3xl">
        {review.quote}
      </blockquote>
      <figcaption className="font-bold">
        — {review.who} · {review.subject}
      </figcaption>
    </div>
  </figure>
);

const ReviewsSlider = () => {
  if (REVIEWS.length === 0) return null;
  const many = REVIEWS.length > 1;

  return (
    <section className="bg-secondary px-6 py-24 text-ink">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 font-display text-2xl font-extrabold">What families say about CuriousLab Academy</h2>
        {many ? (
          <Swiper
            className="reviews-slider"
            modules={[Pagination, Autoplay, A11y]}
            slidesPerView={1}
            loop
            autoplay={{ delay: 7000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true }}
          >
            {REVIEWS.map((r, i) => (
              <SwiperSlide key={i}>
                <Review review={r} />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <Review review={REVIEWS[0]} />
        )}
      </div>
    </section>
  );
};

export default ReviewsSlider;
