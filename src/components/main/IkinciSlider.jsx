import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { useRef, useState } from 'react';
import { sliderData } from '../../services/sliderData';
import { motion,AnimatePresence } from 'framer-motion';



const tabs = [
  { name: 'Kampaniyalar', startIndex: 0 },
  { name: 'Aldın Aldın', startIndex: 8 },
  { name: 'Öne Çıkaanlar', startIndex: 17 },
  { name: 'Markalar', startIndex: 26 }
];

function IkinciSlider() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [currentImg,setCurrentImg]=useState(0)

  const handleTabClick = (tabIndex) => {
    setActiveTabIndex(tabIndex);
    if (swiperInstance) {
      swiperInstance.slideTo(tabs[tabIndex].startIndex);
    }
  };

  const handleSlideChange = (swiper) => {
    // const currentIndex = swiper.activeIndex;
    setCurrentImg(swiper.activeIndex)
    let newActiveTabIndex = 0;
    for (let i = tabs.length - 1; i >= 0; i--) {
      if (currentImg >= tabs[i].startIndex) {
        newActiveTabIndex = i;
        break;
      }
    }
    if (newActiveTabIndex !== activeTabIndex) {
      setActiveTabIndex(newActiveTabIndex);
    }
  };

  return (
    <div className='flex flex-col'>
      <div className='self-start flex'>
        {
          tabs.map((tab, index) => (
            <button 
              key={tab.name}
              onClick={() => handleTabClick(index)} 
              className={`${activeTabIndex === index ? 'bg-[#00bad3] text-white': 'text-[#333]'} cursor-pointer transition-all duration-200 ease-in-out rounded-t-lg max-[410px]:px-[2px] max-[410px]:py-[4px] max-[480px]:text-[11px] text-[14px] px-[16px] py-[8px]`}
            >
              {tab.name}
            </button>
          ))
        }
      </div>
      <div className="imageSliderContainer relative w-full">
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
        onSwiper={setSwiperInstance}
        onSlideChange={handleSlideChange}
        onInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
        }}
        pagination={{
          clickable:true
        }}
        modules={[Navigation,Pagination,Autoplay]} 
        autoPlay={{
            delay: 2500,
            disableOnInteraction: false,
        }}
        slidesPerView={1}
        className="mySwiper2 min-[768px]:aspect-[2408/736] aspect-[366/206] min-[320px]:aspect-[16/9] w-full rounded-b-2xl rounded-tr-2xl">
          {
            sliderData.map((item,index)=>(
                <SwiperSlide key={item.id} className="h-full w-full">
                  {currentImg==index &&
                  <AnimatePresence>
                      <motion.img
                        key={item.id}
                        src={item.img}
                        initial={{ x: 300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -300, opacity: 0 }}
                        // transition={{ duration: 0.2, }}
                        className="h-full w-full object-fill"
                      />
                  </AnimatePresence>}
                </SwiperSlide>
            ))
          }
        </Swiper>
      </div>
    </div>
    
  )
}

export default IkinciSlider
