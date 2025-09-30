import { useEffect, useState } from "react"
import IkinciSlider from "./IkinciSlider"
import IlkSlider from "./IlkSlider"
import Sekiller from "./Sekiller"
import TekrarlananSlider from "./TekrarlananSlider"
import { getAllProducts, getProductsByCategId } from "../../services"

const mainTopSliders = [
    {
        title: 'Şirniyyat, çay, kofe, diabetik',
        data: 'sirin',
        imgUrl: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6863939710b3e900084e3e43/reco.jpg?width=164',
        linkTo: '/',
        id: 5
    },
    {
        title: 'Süd məhsulları',
        data: 'sud',
        imgUrl: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6862d952cd483b0008f12e87/reco6.jpg?width=164',
        linkTo: '/',
        id: 7
    },
    {
        title: 'Yuyucu,təmizləyici vasitələr',
        data: 'yu',
        imgUrl: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6862d952cd483b0008f12e85/reco4.jpg?width=164',
        linkTo: '/',
        id: 9
    },
    {
        title: 'Məişət, mətbəx, tekstil',
        data: 'meiset',
        imgUrl: 'https://cdn2.a101.com.tr/dbmk89vnr/CALL/Image/getw/files/6863939710b3e900084e3e43/reco.jpg?width=164',
        linkTo: '/',
        id: 11
    }
]

function ExtraMain() {
  // const [data,setData]=useState([])

  // useEffect(()=>{
  //   getAllProducts()
  //   .then(res=>setData(res))
  // },[])
  const [data,setData]=useState({})
  useEffect(()=>{
    mainTopSliders.forEach(cat=>{
      getProductsByCategId(cat.id)
      .then(arr=>setData(prev=>({...prev,[cat.data]:arr})))
    })
  },[])

  return (
    <div className="w-[95%] min-[600px]:w-[85%] min-[770px]:w-[75%] min-[1090px]:w-[95%] min-[1290px]:w-[80%] m-auto py-[20px]">
      <IlkSlider />
      <IkinciSlider />

      <div className="justify-center flex items-center gap-0.5 py-[15px]">
        <img src="/assets/img/cargo@3x.webp" width={20} height={20} />
        <p className="text-[#00bad3] text-[14px]">500 TL ve üzeri alışverişlerinizde ücretsiz kargo!</p>
      </div>

      <Sekiller />
      {
        Object.keys(data).length>0 &&
        mainTopSliders.map(categ=>(
          <TekrarlananSlider key={categ.id} 
          {...categ} 
          dataArr={data?.[categ.data]}/>
        ))
      }
    </div>
  )
}

export default ExtraMain
