import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom"
import MenuBar from "./MenuBar";

function Header() {
    const [dropdawn,setDropdown]=useState(false);
    const [shadow,setShadow]=useState(false);
    const location=useLocation();
    
    useEffect(()=>{
        console.log(location);
        if(location.pathname.includes('extra')) {
            setDropdown(true)
            window.onscroll=()=>{
                if(scrollY>0) setShadow(true)
                else setShadow(false)
            }
            return () => {
                window.onscroll = null;
            };
        }
        else {
            setDropdown(false)
            setShadow(false)
            window.onscroll = null;
        }
    },[location])

    return (
        <header className="sticky top-0 z-20">
            <nav className="h-[60px] min-[770px]:h-[68px] w-full bg-gradient-to-r from-[#70E5F4] via-[#35CFE3] to-[#01BAD3]">
                <div id="container" className="w-[95%] min-[600px]:w-[85%] min-[770px]:w-[75%] min-[1090px]:w-[95%] min-[1290px]:w-[80%] m-auto h-full flex justify-start min-[1035px]:justify-between items-center">
                    <div className="flex gap-[6px]">
                        <NavLink to={'normal'}
                        className={({ isActive }) => {
                            const baseClasses = 'relative max-[450px]:max-w-[90px] min-[450px]:w-[125px] min-[770px]:w-[160px] min-[770px]:h-[52px] h-[44px] grid place-items-center  rounded-[6px]';
                            const activeClass = isActive ? 'bg-white' : 'bg-[#dafbff]';
                            return `${activeClass} ${baseClasses}`;
                        }}>
                            {
                                ({isActive})=>(
                                    <>
                                        <img className="w-[80px] h-[22px]" src="/assets/img/normal.jpg" alt="a101"/>
                                        {
                                            isActive && <div className="selected-border-mask w-[calc(100%+30px)] h-[13px] -left-[15px] -bottom-2 absolute bg-white"></div>
                                        }
                                    </>
                                )
                            }
                        </NavLink>
                        <NavLink to={'/extra'}
                        className={({ isActive }) => {
                            const baseClasses = 'relative max-[450px]:max-w-[90px] min-[450px]:w-[125px] min-[770px]:w-[160px] min-[770px]:h-[52px] h-[44px] grid place-items-center  rounded-[6px]';
                            const activeClass = isActive ? 'bg-white' : 'bg-[#dafbff]';
                            return `${activeClass} ${baseClasses}`;
                        }}>
                            {
                                ({isActive})=>(
                                    <>
                                        <img className="w-[80px] h-[22px]" src="/assets/img/extra.jpg" alt="a101"/>
                                        {
                                            isActive && <div className="selected-border-mask w-[calc(100%+30px)] h-[13px] -left-[15px] -bottom-2 absolute bg-white"></div>
                                        }
                                    </>
                                )
                            }
                        </NavLink>
                        <NavLink to={'kapida'}
                        className={({ isActive }) => {
                            const baseClasses = 'relative max-[450px]:max-w-[90px] min-[450px]:w-[125px] min-[770px]:w-[160px] min-[770px]:h-[52px] h-[44px] grid place-items-center  rounded-[6px]';
                            const activeClass = isActive ? 'bg-white' : 'bg-[#dafbff]';
                            return `${activeClass} ${baseClasses}`;
                        }}>
                            {
                                ({isActive})=>(
                                    <>
                                        <img className="w-[80px] h-[22px]" src="/assets/img/kapida.jpg" alt="a101"/>
                                        {
                                            isActive && <div className="selected-border-mask w-[calc(100%+30px)] h-[13px] -left-[15px] -bottom-2 absolute bg-white"></div>
                                        }
                                    </>
                                )
                            }
                        </NavLink>
                    </div>
                    <div className="hidden min-[1035px]:flex gap-[8px]">
                        <button className="py-[8px] px-[16px] bg-[#f3f6fa] h-[48px] rounded-[9999px] flex items-center gap-[2px] text-[#00bad3] cursor-pointer text-[14px] font-[500]">
                            <svg width="17" height="18" viewBox="0 0 17 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.249268 7.20081V15.3183C0.249268 16.5213 1.22809 17.5002 2.43086 17.5002H13.8853C15.0884
                                17.5002 16.0672 16.5213 16.0672 15.3183V7.20081C16.0672 5.99775 15.0884 5.01892 13.8853 5.01892L11.6758
                                5.01906C11.9356 4.86076 12.1473 4.69535 12.2778 4.52635C13.0521 3.52573 12.8689 2.08692 11.8683
                                1.31265C11.4511 0.989786 10.9574 0.833496 10.4678 0.833496C9.78305 0.833496 9.10601 1.13899 8.65444
                                    1.72223C8.42397 2.02004 8.26651 2.55616 8.15805 3.16145C8.04972 2.55602 7.89213 2.01976 7.66166 
                                    1.72223C7.21038 1.139 6.53334 0.833496 5.84861 0.833496C5.35904 0.833496 4.86538 0.989804 4.44825
                                    1.31294C3.44763 2.08721 3.26443 3.52602 4.0387 4.52664C4.16938 4.69548 4.38121 4.86075 4.64074
                                    5.01935L2.43079 5.01921C1.22802 5.01907 0.249268 5.99778 0.249268 7.20081ZM1.34016 15.3183V9.92821H7.61275V16.4094H2.4309C1.82959 
                                    16.4094 1.34016 15.92 1.34016 15.3183ZM14.9765 15.3183C14.9765 15.9197 14.487 16.4092 13.8856 16.4092H8.70371V9.92836H14.9763L14.9765 
                                    15.3183ZM13.8857 6.11006C14.4872 6.11006 14.9766 6.5995 14.9766 7.20095V8.83732L8.70401 8.83718V6.11007L13.8857 6.11006ZM9.51727 2.38995C9.74618
                                    2.09399 10.0928 1.92432 10.4679 1.92432C10.7351 1.92432 10.9884 2.01101 11.2006 2.17529C11.4542 2.37145 11.6159 2.65473 11.6566 2.97248C11.6972 
                                    3.29051 11.6115 3.6051 11.4153 3.85838C11.2036 4.12373 10.2149 4.56731 9.05346 4.94898C9.13161 3.72999 9.31326 2.662 9.51727 2.38995ZM4.66013
                                        2.9726C4.7007 2.65458 4.86256 2.37158 5.1161 2.17541C5.32836 2.01113 5.58174 1.92444 5.84894 1.92444C6.2239 1.92444 6.57041 2.09427 6.79916 
                                        2.38981C7.00287 2.66129 7.18422 3.72983 7.26268 4.94965C6.10204 4.56842 5.11366 4.12469 4.90171 3.85876C4.70512 3.60523 4.61941 3.29061 4.66013
                                        2.9726ZM7.61275 6.10999V8.8374L1.34016 8.83725V7.20074C1.34016 6.59928 1.82959 6.10985 2.43105 6.10985L7.61275 6.10999Z" fill="#00BAD3">
                                </path>
                            </svg>
                            <span>Kampaniyalar</span>
                        </button>
                        <button className="py-[8px] px-[16px] bg-[#f3f6fa] h-[48px] rounded-[9999px] flex items-center gap-[2px] text-[#00bad3] cursor-pointer text-[14px] font-[500]">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10.0001" cy="6.24984" r="3.90833" stroke="#00BAD3" strokeWidth="1.35"></circle>
                                <path d="M1.925 16.2779C1.925 14.1961 3.61264 12.5085 5.69445 12.5085H14.3056C16.3874 12.5085 18.075 14.1961 18.075 16.2779C18.075 17.1324 17.3823 17.8252 16.5278 17.8252H3.47222C2.61771 17.8252 1.925 17.1324 1.925 16.2779Z" stroke="#00BAD3" strokeWidth="1.35">
                                </path>
                            </svg>
                            <span>Giriş yap</span>
                        </button>
                    </div>
                </div>
            </nav>
            <aside className="h-[60px] min-[770px]:h-[68px] w-full bg-white border-b border-[#e5e7e9]">
                <div className="w-[95%] min-[600px]:w-[85%] min-[770px]:w-[75%] min-[1090px]:w-[95%] min-[1290px]:w-[80%] m-auto relative h-full flex justify-center items-center">
                    <input type="text" className="caret-[#20c3da] text-center outline-none border border-[#e5e7e9] text-[#333333] placeholder:text-[#8d939c] w-full h-[40px] min-[800px]:h-[48px] rounded-[9999px] py-2 pl-8 pr-1" placeholder="Aramak istediğin ürünü yaz..." />
                    <svg className="absolute left-[2%]" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.875 18.75C15.2242 18.75 18.75 15.2242 18.75 10.875C18.75 6.52576 15.2242 3 10.875 3C6.52576 3 3 6.52576 3 10.875C3 15.2242 6.52576 18.75 10.875 18.75Z" stroke="#333333" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"></path><path d="M16.4434 16.4434L20.9997 20.9997" stroke="#333333" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                        </path>
                    </svg>
                </div>
            </aside>
            {
                (dropdawn && <MenuBar shadow={shadow} /> )
            }
        </header>
    )
}

export default Header
