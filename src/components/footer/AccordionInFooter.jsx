import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';

function AccordionInFooter() {
  return (
    <div>
      <Accordion defaultExpanded={false} disableGutters={true} square={true} 
      sx={{
        boxShadow:'none',
        py:'6px'
      }}>
        <AccordionSummary
          expandIcon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8L10 11.5L6 8" stroke="#333333" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          }
          sx={{px:'0px'}}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography 
          component="span"
          sx={{
            color:'#00bad3',
            fontSize:'14px',
            fontWeight:'400',
            fontFamily:'TTFors'
          }}
          >Site Haritası
          </Typography>
        </AccordionSummary>
        <AccordionDetails 
        sx={{
          px:0,
          pb:2
        }}>
          <ul className='text-[16px]'>
            <li>Ana Sayfa</li>
            <li>Kampanyalar</li>
            <li>Hakkımızda</li>
            <li>Bilgi Toplumu Hizmetleri</li>
            <li>Kişisel Verilerin Korunması</li>
            <li>İletişim</li>
            <li>İşlem Rehberi</li>
          </ul>
        </AccordionDetails>
      </Accordion>
      <Accordion 
        disableGutters={true} 
        square={true} 
        sx={{
          boxShadow:'none',
          py:'6px',
          '&.Mui-expanded::before': {
            opacity: 1,
          },
          '&.Mui-expanded::after': {
            opacity: 1,
          },
        }}
        >
        <AccordionSummary
          expandIcon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8L10 11.5L6 8" stroke="#333333" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          }
          sx={{px:'0px'}}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography 
          component="span"
          sx={{
            color:'#00bad3',
            fontSize:'14px',
            fontWeight:'400',
            fontFamily:'TTFors'
          }}
          >Aldın Aldın</Typography>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            px:0,
            pb:2
          }}
        >
          <ul className='text-[16px] '>
            <li>Elektronik</li>
            <li>Ev & Yaşam</li>
            <li>Anne & Bebek & Oyuncak</li>
            <li>Kozmetik & Kişisel Bakım</li>
            <li>Oto Bahçe & Yapı</li>
            <li>Giyim & Aksesuar</li>
            <li>Kitap & Kırtasiye</li>
          </ul>
        </AccordionDetails>
      </Accordion>
      <Accordion 
        disableGutters={true} 
        square={true} 
        sx={{
          boxShadow:'none',
          py:'6px',
          '&.Mui-expanded::before': {
            opacity: 1,
          },
        }}
        >
        <AccordionSummary
          expandIcon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8L10 11.5L6 8" stroke="#333333" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          }
          sx={{px:'0px'}}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography 
          component="span"
          sx={{
            color:'#00bad3',
            fontSize:'14px',
            fontWeight:'400',
            fontFamily:'TTFors'
          }}
          >En Çok Satanlar</Typography>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            px:0,
            pb:2
          }}
        >
          <ul className='text-[16px] '>
            <li>Televizyon</li>
            <li>Cep Telefonu</li>
            <li>Beyaz Eşya</li>
            <li>Bilgisayar</li>
            <li>Elektrikli Ev Aletleri</li>
            <li>Mobilya</li>
            <li>Bebek Bezi</li>
          </ul>
        </AccordionDetails>
      </Accordion>
      <Accordion 
        disableGutters={true} 
        square={true} 
        sx={{
          boxShadow:'none',
          py:'6px',
          '&.Mui-expanded::before': {
            opacity: 1,
          },
          '&.Mui-expanded::after': {
            opacity: 1,
          },
        }}
        >
        <AccordionSummary
          expandIcon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8L10 11.5L6 8" stroke="#333333" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          }
          sx={{px:'0px'}}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography 
          component="span"
          sx={{
            color:'#00bad3',
            fontSize:'14px',
            fontWeight:'400',
            fontFamily:'TTFors'
          }}
          >Yardım</Typography>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            px:0,
            pb:2
          }}
        >
          <ul className='text-[16px] '>
            <li>Sipariş Takip</li>
            <li>Popüler Sorular</li>
            <li>İptal - İade</li>
            <li>Kargo & Teslimat</li>
            <li>Sipariş</li>
            <li>Üyelik</li>
            <li>Ödeme</li>
            <li>Fatura</li>
            <li>Ürün Özellikleri</li>
            <li>Hediye Çeki & Kampanya</li>
            <li>İletişim</li>
            <li>Bize Ulaşın</li>
            <li>Müşteri Hizmetleri</li>
            <li>Hadi Yanındaki Banka</li>
          </ul>
        </AccordionDetails>
      </Accordion>
      <Accordion 
        disableGutters={true} 
        square={true} 
        sx={{
          boxShadow:'none',
          py:'6px',
          '&.Mui-expanded::before': {
            opacity: 1,
          },
        }}
        >
        <AccordionSummary
          expandIcon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8L10 11.5L6 8" stroke="#333333" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          }
          sx={{px:'0px'}}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography 
          component="span"
          sx={{
            color:'#00bad3',
            fontSize:'14px',
            fontWeight:'400',
            fontFamily:'TTFors'
          }}
          >Sözleşmeler</Typography>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            px:0,
            pb:2
          }}
        >
          <ul className='text-[16px] '>
            <li>Üyelik sözleşmesi</li>
            <li>Mesafeli Satış Sözleşmesi</li>
            <li>Ön Bilgilendirme Formu</li>
            <li>Açık Rıza Metni</li>
            <li>Kişisel Verilerin Korunması</li>
            <li>Aydınlatma Metni</li>
            <li>İç Sağlığı ve Güvenliyi Politikası</li>
            <li>Çevre Politikası</li>
            <li>İptal - İade Koşulları</li>
            <li>Cayma Hakkı Kullanım Şartları</li>
            <li>Müşteri Danışma Hattı Aydınlatma Metni</li>
          </ul>
        </AccordionDetails>
      </Accordion>
      <Accordion 
        disableGutters={true} 
        square={true} 
        sx={{
          boxShadow:'none',
          py:'6px',
          '&.Mui-expanded::before': {
            opacity: 1,
          },
          '&.Mui-expanded::after': {
            opacity: 1,
          },
        }}
        >
        <AccordionSummary
          expandIcon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8L10 11.5L6 8" stroke="#333333" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          }
          sx={{px:'0px'}}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography 
          component="span"
          sx={{
            color:'#00bad3',
            fontSize:'14px',
            fontWeight:'400',
            fontFamily:'TTFors'
          }}
          >Popüler Kategoriler</Typography>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            px:0,
            pb:2
          }}
        >
          <ul className='text-[16px] '>
            <li>Telefon & Aksesuar</li>
            <li>Televizyon & Ses Sistemi</li>
            <li>Bilgisayar & Tablet</li>
            <li>Anne & Bebek & Oyuncak</li>
            <li>Kozmetik & Kişisel Bakım</li>
            <li>Ev & Yaşam</li>
            <li>Giyim & Aksesuar</li>
            <li>Oto & Bahçe & Yapı</li>
            <li>Mobilya</li>
            <li>Mutfak</li>
            <li>Spor & Outdoor</li>
          </ul>
        </AccordionDetails>
      </Accordion>
      <Accordion 
        disableGutters={true} 
        square={true} 
        sx={{
          boxShadow:'none',
          py:'6px',
          '&.Mui-expanded::before': {
            opacity: 1,
          },
        }}
        >
        <AccordionSummary
          expandIcon={
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8L10 11.5L6 8" stroke="#333333" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          }
          sx={{px:'0px'}}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography 
          component="span"
          sx={{
            color:'#00bad3',
            fontSize:'14px',
            fontWeight:'400',
            fontFamily:'TTFors'
          }}
          >Popüler Markalar</Typography>
        </AccordionSummary>
        <AccordionDetails
          sx={{
            px:0,
            pb:2
          }}
        >
          <ul className='text-[16px] '>
            <li>Apple</li>
            <li>Adidas</li>
            <li>Arzum</li>
            <li>Birkenstock</li>
            <li>Braun</li>
            <li>Calvin Klein</li>
            <li>Crocs</li>
            <li>Columbia</li>
            <li>Golden Goose</li>
            <li>Philips</li>
            <li>New Balance</li>
          </ul>
        </AccordionDetails>
      </Accordion>
    </div>
  )
}

export default AccordionInFooter
