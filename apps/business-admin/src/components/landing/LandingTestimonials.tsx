'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Founder, IronFit Gym Chains',
    city: 'Patna & Lucknow',
    rating: 5,
    avatar: '/landing/assets/img/team/11.jpg',
    quote:
      'Webin10 completely automated our member renewal reminders. Earlier we lost 25% renewals because of forgotten due dates. With WhatsApp automation, 92% of members renew before the 1st of every month!',
  },
  {
    name: 'Pooja Verma',
    role: 'Managing Director, Zenith Academy',
    city: 'Delhi NCR',
    rating: 5,
    avatar: '/landing/assets/img/team/12.jpg',
    quote:
      'The GST invoicing and multi-staff permission system is the best in India. Our accountants love the 1-click B2B & B2C reports, and our front-desk logs student attendance in seconds.',
  },
  {
    name: 'Vikramaditya Roy',
    role: 'Director, Pulse Fitness Club',
    city: 'Kolkata',
    rating: 5,
    avatar: '/landing/assets/img/team/13.jpg',
    quote:
      'Setting up took barely 5 minutes. Razorpay payment links generated directly on WhatsApp with instant receipts made collecting monthly subscriptions effortless.',
  },
];

export default function LandingTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <div id="testimonials" className="testimonial-style-two-area default-padding relative bg-dark text-light">
      <div className="shape">
        <Image
          src="/landing/assets/img/shape/20.png"
          alt="shape"
          width={400}
          height={400}
          style={{ width: 'auto', height: 'auto' }}
        />
      </div>
      <div className="container">
        <div className="site-heading text-center text-light">
          <div className="col-xl-6 offset-xl-3 col-lg-8 offset-lg-2">
            <span className="sub-title">Testimonials</span>
            <h2 className="title split-text text-white">Loved by 500+ Indian Fitness & Education Leaders</h2>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-8 col-lg-10">
            <div className="testimonial-style-two-item bg-black bg-opacity-25 p-4 p-md-5 rounded-4 border border-secondary border-opacity-25 position-relative">
              <div className="testimonial-provider d-flex align-items-center mb-4">
                <div className="thumb me-3">
                  <Image
                    src={current.avatar}
                    alt={current.name}
                    width={70}
                    height={70}
                    className="rounded-circle border border-2 border-success"
                  />
                </div>
                <div className="info">
                  <h3 className="h4 text-white mb-1">{current.name}</h3>
                  <span className="text-success fw-semibold small">
                    {current.role} &bull; {current.city}
                  </span>
                </div>
              </div>

              <div className="testimonial-style-two-info">
                <div className="review d-flex align-items-center justify-content-between mb-3">
                  <div className="ratings text-warning fs-5">
                    {[...Array(current.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star me-1"></i>
                    ))}
                  </div>
                  <div className="text-muted small">Verified Customer &bull; Active Plan</div>
                </div>
                <p className="lead text-light fst-italic mb-0" style={{ lineHeight: '1.7' }}>
                  &ldquo;{current.quote}&rdquo;
                </p>
              </div>

              {/* Slider Navigation */}
              <div className="d-flex align-items-center justify-content-end gap-2 mt-4 pt-3 border-top border-secondary border-opacity-25">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="btn btn-outline-light btn-sm rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '40px', height: '40px' }}
                  aria-label="Previous testimonial"
                >
                  <i className="fas fa-arrow-left"></i>
                </button>
                <span className="small text-muted px-2">
                  {currentIndex + 1} / {testimonials.length}
                </span>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="btn btn-outline-light btn-sm rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '40px', height: '40px' }}
                  aria-label="Next testimonial"
                >
                  <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
