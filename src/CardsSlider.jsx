import { useState, useEffect } from 'react';

const setImageFlags = import.meta.glob('./assets/flags/*.{png,svg,webp,jpg,jpeg}', { eager: true }); 
const setImageNormal = import.meta.glob('./assets/images/*.{png,svg,webp,jpg,jpeg}', { eager: true });
const ImageFlags = Object.values(setImageFlags).map((mod) => mod.default); 
const ImageNormal = Object.values(setImageNormal).map((mod) => mod.default);

export default function CardsSlider({ todayValue, yesterdayValue }) {
   
   const divcardsqare = () => {
       return {
           display: 'flex',
           width: "max-content",
           height:'40px',
           alignItems: 'center',
           justifyContent: 'center',
           background: "rgb(61,61,61)",
           animation: 'spin 35s linear infinite',
           paddingLeft: '130px' 
       };
   };
   
   const cardsqare = () => {
       return {
           display: 'flex',
           flexShrink :0 ,
           fontFamily: 'customfont',
           flex: '0 0 260px', 
           alignItems: 'center',
           justifyContent: 'center',
           height: "inherit",
           color: "rgb(121,121,121)",
           flexDirection: 'row',
           fontSize: '14px',
           gap:'10px'
           };
   };

   const fatherdivcontainer = () => {
       return {
           display: 'flex',
           width: '100%',
           height: "40px",
           flexShrink :0 ,
           overflowX: 'hidden',
           background: "rgb(61,61,61)",
           position: 'relative', 
           alignItems: 'center'
       };
   };

   return (
       <>
         <div style={fatherdivcontainer()}>
            
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '110px',
                height: '100%',
                background: '#ccff00',
                fontFamily: 'customfont',
                position: 'absolute',
                left: 0,
                top: 0,
                zIndex: 20,
                flexShrink :0 ,
            }}>
                <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#000' }}>LIVE MARKET</span>
            </div>

            <div style={divcardsqare()}>
               {yesterdayValue &&  yesterdayValue.rates && todayValue && todayValue.rates && Object.entries(todayValue.rates).map(([currency, rate], index) => {
                   const change = rate - yesterdayValue.rates[currency];
                   const compare = rate > yesterdayValue.rates[currency];
                   return (
                       <span key={`first-${index}`} style={cardsqare()}>
                           USD/{currency} {rate.toFixed(3)}
                           <span style={{ color: compare ? 'green' : 'red', marginLeft: '6px' }}> {compare ? '\u25B2' : '\u25BC'} </span>
                           <span style={{ marginLeft: '6px', color: compare ? 'green' : 'red' }}>{((change/yesterdayValue.rates[currency]) * 100).toFixed(3)}%</span>
                       </span>
                   );
               })}
               
               {yesterdayValue && yesterdayValue.rates && todayValue && todayValue.rates && Object.entries(todayValue.rates).map(([currency, rate], index) => {
                   const change = rate - yesterdayValue.rates[currency];
                   const compare = rate > yesterdayValue.rates[currency];
                   return (
                       <span aria-hidden key={`second-${index}`} style={cardsqare()}>
                           USD/{currency} {rate.toFixed(3)}
                           <span style={{ color: compare ? 'green' : 'red', marginLeft: '6px' }}> {compare ? '\u25B2' : '\u25BC'} </span>
                           <span style={{ marginLeft: '6px', color: compare ? 'green' : 'red' }}>{((change/yesterdayValue.rates[currency]) * 100).toFixed(3)}%</span>
                       </span>
                   );
               })}
            </div>
         </div>
       </>
   );
}