
const dropownLiler=['Elektronik','Ev & Yaşam','Giyim & Aksesuar','Oto & Bahçe & Yapı','Anne & Bebek & Oyuncak','Kozmetik & Kişisel & Bakım','Kitap & Kırtasiye','Market']

function MenuBar({shadow}) {
    return (
        <section className={`${shadow ? 'shadow-dropdownNav':''} hidden min-[1035px]:block h-[40px] w-full bg-white border-b border-[#e5e7e9]`}>
            <ul className="w-[95%] min-[600px]:w-[85%] min-[770px]:w-[75%] min-[1090px]:w-[95%] min-[1290px]:w-[80%] m-auto h-full flex items-center justify-center">
                {
                    dropownLiler.map((item,i)=>(
                        <div key={i} className="flex items-center">
                            <li className="cursor-pointer h-full grid place-items-center text-[10px] text-[#333] min-[1300px]:text-[12px] min-[1460px]:text-[14px] min-[1270px]:font-[500] px-[16px] text-center"><span>{item}</span></li>
                            { i!=(dropownLiler.length-1) && <div className="h-[24px] w-[1px] bg-[#e5e7eb]"></div> }
                        </div>
                    ))
                }
            </ul>
        </section>
    )
}

export default MenuBar
