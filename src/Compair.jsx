import { useState } from 'react';
import './index.css';

const setImageNormal = import.meta.glob('./assets/images/*.{png,svg,webp,jpg,jpeg}',{eager : true });
const ImageNormal = Object.values(setImageNormal).map(mod => mod.default);
const setImageFlags = import.meta.glob('./assets/flags/*.{png,svg,webp,jpg,jpeg}',{eager: true});
const ImageFlags = Object.values(setImageFlags).map(mod => mod.default);

export default function Compair({ savedval , alldates , datarules , Fovarite, Fovarite1 }) {
   
   const Span1ShortCut = ({flag, currencys, normalimg, rates,checks,setchecks}) => {
      return (
         <span id='card'>
            <span style={{display:'flex', height:'30px', flexDirection:'row', gap:'10px'}}> 
               <img id='flagimg' src={flag} alt="" />
               {currencys} 
            </span>
            <span style={{display:'flex', height:'35px', paddingBottom:'10px', alignItems:"center", flexDirection:'row', gap:'10px'}}>
               {rates}
               <img src={normalimg} alt="" />
            </span>
         </span>
      );
   }; 

   return (
      <>
         <div id='header-Compair-container'>
            <div style={{paddingLeft:'10px'}}>MULTI-CURRENCY</div>  
            <div style={{paddingRight:'10px'}}>1,000 USD</div>
         </div>
         <div id="Compair-container">
            {alldates[0] && alldates[0].rates && 
               Object.entries(alldates[0].rates).map(([currency, rate], index) => (
                  <Span1ShortCut
                     key={currency} 
                     flag={ImageFlags[index]}
                     currencys={currency}
                     normalimg={
                        (Fovarite && Fovarite[index] === true) || (Fovarite1 && Fovarite1[index] === true)
                           ? ImageNormal[ImageNormal.length - 4] 
                           : ImageNormal[ImageNormal.length - 3] 
                     }
                     rates={rate}
                  />
               ))
            }
         </div>
      </>
   );
}