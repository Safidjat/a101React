import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';
import { useRef } from 'react';
import { NavLink } from 'react-router-dom';

function TekrarlananSlider({title , dataArr ,imgUrl ,linkTo}) {
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    
    return (
        <div className='flex flex-col gap-[10px]'>
        <div className='flex justify-between items-center'>
            <h1 className='text-[16px] text-[#333] font-[500] max-[450px]:text-[12px] '>{title}</h1>
            <button className='cursor-pointer flex items-center gap-0.5 text-[#00bad3]'>
                <NavLink to={linkTo} className='font-[500] text-[14px] max-[450px]:text-[12px]'>Tümünü Gör</NavLink>
                <svg className="max-[450px]:w-[14px] max-[450px]:h-[14px]" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5L16 12L8 19" stroke="#00BAD3" strokeWidth="2" 
                        strokeLinecap="round" strokeLinejoin="round">
                    </path>
                </svg>
            </button>
        </div>
        <div className=' flex gap-[8px] max-h-[332px] w-full'>
            <div className='cursor-pointer rounded-[16px] overflow-hidden max-w-[160px] aspect-[154/302]'><img src={imgUrl} className='object-cover size-full'/></div>

            <div className='overflow-hidden w-full relative'>
                <button 
                ref={prevRef}
                className="absolute top-[50%] translate-y-[-50%] left-0 z-10 flex items-center justify-start cursor-pointer disabled:opacity-0"
                role="button"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="34" height="58" viewBox="0 0 34 58" fill="none">
                        <g clipPath="url(#clip0_3793_365276)">
                        <g filter="url(#filter0_d_3793_365276)">
                            <path d="M0 4V4C13.2548 4 24 14.7452 24 28V30C24 43.2548 13.2548 54 0 54V54V4Z" fill="#00BAD3">
                            </path>
                        </g>
                        <path d="M12 34L6.16667 29L12 24" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        </path>
                        </g>
                        <defs><filter id="filter0_d_3793_365276" x="-4" y="2" width="32" height="58" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"></feColorMatrix><feOffset dy="2"></feOffset><feGaussianBlur stdDeviation="2"></feGaussianBlur><feComposite in2="hardAlpha" operator="out"></feComposite><feColorMatrix type="matrix" values="0 0 0 0 0.2 0 0 0 0 0.2 0 0 0 0 0.2 0 0 0 0.15 0"></feColorMatrix><feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_3793_365276"></feBlend><feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_3793_365276" result="shape"></feBlend></filter><clipPath id="clip0_3793_365276"><rect width="34" height="58" fill="white"></rect></clipPath>
                        </defs>
                    </svg>
                </button>

                <button 
                ref={nextRef}
                className="absolute top-[50%] translate-y-[-50%] right-0 z-10 flex items-center justify-end cursor-pointer disabled:opacity-0"
                role="button"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="34" height="58" viewBox="0 0 34 58" fill="none"><g clipPath="url(#clip0_3793_365277)"><g filter="url(#filter0_d_3793_365277)">
                        <path d="M34 4V4C20.7452 4 10 14.7452 10 28V30C10 43.2548 20.7452 54 34 54V54V4Z" fill="#00BAD3"></path></g><path d="M22 34L27.8333 29L22 24" stroke="white" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round"></path></g><defs><filter id="filter0_d_3793_365277" x="6" y="2" width="32" height="58" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"></feColorMatrix><feOffset dy="2">
                        </feOffset><feGaussianBlur stdDeviation="2"></feGaussianBlur><feComposite in2="hardAlpha" operator="out"></feComposite><feColorMatrix type="matrix" values="0 0 0 0 0.2 0 0 0 0 0.2 0 0 0 0 0.2 0 0 0 0.15 0">
                        </feColorMatrix><feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_3793_365277"></feBlend><feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_3793_365277" result="shape">
                        </feBlend></filter><clipPath id="clip0_3793_365277"><rect width="34" height="58" fill="white" transform="matrix(-1 0 0 1 34 0)"></rect></clipPath></defs>
                    </svg>
                </button>
                <Swiper
                    onInit={(swiper) => {
                        swiper.params.navigation.prevEl = prevRef.current;
                        swiper.params.navigation.nextEl = nextRef.current;
                        swiper.navigation.init();
                        swiper.navigation.update();
                    }}
                    slidesPerView={1} 
                    spaceBetween={10}
                    modules={[Navigation,Autoplay]}
                    autoPlay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        // 270: {
                        //     slidesPerView: 'auto',
                        //     spaceBetween: 10,
                        // },
                        // 1490: {
                        //     slidesPerView: 6,
                        //     spaceBetween: 20,
                        // },
                        460: {
                            slidesPerView: 2,
                            spaceBetween: 15,
                        },
                        530: {
                            slidesPerView: 2.5,
                            spaceBetween: 15,
                        },
                        740: {
                            slidesPerView: 3,
                            spaceBetween: 10,
                        },
                        900: {
                            slidesPerView: 3.5,
                            spaceBetween: 10,
                        },
                        1015: {
                            slidesPerView: 4,
                            spaceBetween: 10,
                        },
                        1090: {
                            slidesPerView: 6,
                            spaceBetween: 10,
                        },
                        1240: {
                            slidesPerView: 6,
                            spaceBetween: 10,
                        },
                        1250: {
                            slidesPerView: 7,
                            spaceBetween: 10,
                        },
                    }}
                    className="mySwiper3 absolute size-full"
                >
                    {   
                        dataArr &&
                        dataArr.map(item=>(
                            <SwiperSlide key={item.id} className='aspect-[154/302] max-w-[160px]'>
                                <div className='rounded-[16px] p-[8px] border border-[#e5e7e9] size-full flex flex-col justify-between'>
                                    <div className='self-end'>
                                        <svg className='cursor-pointer' width="22" height="22" viewBox="0 0 18 18" fill="none" 
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path fillRule="evenodd" clip-rule="evenodd" d="M5.46963 1.80078C4.20662 1.80078 3.04345 2.30266 2.19595 3.21429C1.35875 4.11493 0.899902 5.34285 0.899902 6.66966C0.899902 
                                                8.04065 1.4164 9.29102 2.51008 10.5999C3.48437 11.7657 4.88215 12.9471 6.48975 14.3058L6.48975 14.3058L6.49468 14.3099L6.49749 14.3124C7.04733 14.777 7.67004 15.3034 8.31586 15.8635C8.50528 16.028 8.74818 16.1184 8.9999 16.1184C9.25152 16.1184 9.49455 16.028 9.68386 15.8637C10.3311 15.3023 10.9548 14.7751 11.5056 14.3097L11.5118 14.3044C13.1186 12.9463 14.5158 11.7654 15.4898 10.5998C16.5835 9.29101 17.0999 8.04064 17.0999 6.66966C17.0999 5.34286 16.6412 4.11494 15.804 3.21429C14.9565 2.30266 13.7932 1.80078 12.5303 1.80078C11.5843 1.80078 10.7172 2.09786 9.95552 2.68209C9.60498 2.95093 9.28526 3.27419 8.99992 3.64691C8.71464 
                                                3.27418 8.39482 2.95092 8.04441 2.68209C7.28274 2.09786 6.4156 1.80078 5.46963 1.80078ZM2.03704 6.66966C2.03704 5.62228 2.39203 4.66831 3.0314 3.98048C3.66088 3.30345 4.526 2.93032 5.46963 2.93032C6.15817 2.93032 6.78983 3.14696 7.34932 3.57601C7.84963 3.95976 8.19989 4.44664 8.40604 4.78939C8.53215 4.99892
                                                8.75471 5.12414 8.9999 5.12414C9.24509 5.12414 9.46765 4.99892 9.59376 4.78939C9.80005 4.44662 10.1503 3.95976 10.6505 3.576C11.21 3.14696 11.8416 2.93032 12.5303 2.93032C13.4738 2.93032 14.3391 3.30345 14.9684 3.98048C15.6078 4.66831 15.9628 5.62228 15.9628 6.66966C15.9628 7.76847 15.5528 8.756 14.6148 9.87853C13.705 10.9673 12.3495 12.1132 10.7686 13.4496C10.2341 13.9011 9.63043 14.4114 8.99869 14.9563C8.37055 14.4125 7.76785 13.903 7.2345 13.4522L7.23366 
                                                13.4515L7.23117 13.4495C5.6503 12.1133 4.29485 10.9673 3.38511 9.87853C2.44705 8.756 2.03704 7.76846 2.03704 6.66966Z" 
                                                fill="#333333">
                                            </path>
                                        </svg>
                                    </div>
                                    <div className='h-[126px] w-full'><img src={item.img[0]} className='w-full h-full object-cover'/></div>
                                    <div className='min-h-[30px]'>
                                        <h3 className='text-xs font-medium break-all line-clamp-2'>{item.name}</h3>
                                    </div>
                                    <div className='flex flex-col'>
                                        <h4 className='text-[#333] text-xs line-through'>{item.totalPrice.toLocaleString('en-US')}</h4>
                                        <h2 className='text-[#EA242A] font-medium text-base'>{item.totalPrice.toLocaleString('en-US')}</h2>
                                        <h4 className='text-[#333] text-xs min-h-[32px] line-clamp-2'>{item.description}</h4>
                                    </div>
                                    <button className='p-[4px] text-[14px] rounded-[9999px] w-full bg-[#00bad3] text-white cursor-pointer'>Sepete ekle</button>
                                </div>
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
            </div>
            
        </div>
        </div>
    )
}

export default TekrarlananSlider
