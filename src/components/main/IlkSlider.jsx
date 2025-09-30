import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';
import { useEffect, useRef, useState } from 'react';
import { getAllCategories, getAllProducts } from '../../services';

function IlkSlider() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    const [data,setData]=useState([])

    useEffect(()=>{
        getAllProducts()
        .then(resp=>setData(resp))
    },[])

    return (
        <div className='relative pb-[20px]'>
            <button 
                ref={prevRef}
                className="absolute top-0 left-0 z-10 w-[70px] h-[88px] flex items-center justify-start 
                        bg-gradient-to-r from-[#f3f6fa] to-transparent 
                        cursor-pointer disabled:opacity-0 transition-opacity"
                role="button"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 19L8 12L16 5" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
            </button>
            <button 
                ref={nextRef}
                className="absolute top-0 right-0 z-10 w-[70px] h-[88px] flex items-center justify-end
                        bg-gradient-to-l from-[#f3f6fa] to-transparent 
                        cursor-pointer disabled:opacity-0 transition-opacity"
                role="button"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5L16 12L8 19" stroke="#333333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
            </button>
            

            <Swiper
                onInit={(swiper) => {
                    // Шаг 3.3: Сообщаем Swiper'у о наших кастомных кнопках
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                    swiper.navigation.init();
                    swiper.navigation.update();
                }}
                slidesPerView={1}
                breakpoints={{
                    270: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    315: {
                        slidesPerView: 3,
                        spaceBetween: 10,
                    },
                    390: {
                        slidesPerView: 4,
                        spaceBetween: 10,
                    },
                    500: {
                        slidesPerView: 5,
                        spaceBetween: 15,
                    },
                    750: {
                        slidesPerView: 6,
                        spaceBetween: 20,
                    },
                    860: {
                        slidesPerView: 8,
                        spaceBetween: 20,
                    },
                    1200: {
                        slidesPerView: 10,
                        spaceBetween: 20,
                    },
                }}
                modules={[Navigation,Autoplay]}
                loop={true}
                autoPlay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                className="mySwiper1 absolute"
            >
                {   data&&
                    data.map(item=>(
                        <SwiperSlide>
                            <div className='w-full flex flex-col items-center gap-2'>
                                <img src={item.img} className='aspect-square h-[85px] object-cover rounded-[16px]' />
                                <p className='text-center text-xs break-all line-clamp-2 font-medium'>{item.name}</p>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>
    )
}

export default IlkSlider
