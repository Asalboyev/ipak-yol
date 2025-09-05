'use client'

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';

import { Autoplay, Navigation } from 'swiper/modules';

function Banner({images}: {images: string[]}) {
    return (
        <Swiper
            spaceBetween={0}
            centeredSlides={true}
            autoplay={{
                delay: 3500,
                disableOnInteraction: false,
            }}
            pagination={{
                clickable: true,
            }}
            navigation={{
                prevEl: '.custom-prev',
                nextEl: '.custom-next',
            }}
            loop={true}
            modules={[Autoplay, Navigation]}
            className="mySwiper rounded-lg h-[200px] relative"
        >
            <button className="custom-prev absolute w-[48px] h-[48px] bg-[#FFFFFF3D] flex justify-center items-center rounded-[8px] lg:top-1/2 max-lg:bottom-5 transform lg:-translate-y-1/2 lg:left-4 max-lg:right-[80px] z-[30]">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="white" d="m10.8 12l3.9 3.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-4.6-4.6q-.15-.15-.212-.325T8.425 12t.063-.375t.212-.325l4.6-4.6q.275-.275.7-.275t.7.275t.275.7t-.275.7z"/></svg>
            </button>
            <button className="custom-next absolute w-[48px] h-[48px] bg-[#FFFFFF3D] flex justify-center items-center rounded-[8px] lg:top-1/2 max-lg:bottom-5 transform lg:-translate-y-1/2 lg:right-4 max-lg:right-5 z-[30]" >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="white" d="M12.6 12L8 7.4L9.4 6l6 6l-6 6L8 16.6z"/></svg>
            </button>
            {images?.map((item, index) => (
                <SwiperSlide
                    key={index}
                    className='bg-custom'
                >
                    <img src={item} alt="img" />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}

export default Banner;