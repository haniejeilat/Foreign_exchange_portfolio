import { useState, useEffect } from "react";
import CardsSlider from './CardsSlider';
import MiddleContainer from "./MiddleContainer.jsx";
import History from "./History.jsx";
import Compair from "./Compair.jsx";

const setImageNormal = import.meta.glob('./assets/images/*.{png,svg,webp,jpg,jpeg}', { eager: true });
const ImageNormal = Object.values(setImageNormal).map(mod => mod.default);
const setImageFlags = import.meta.glob('./assets/flags/*.{png,svg,webp,jpg,jpeg}', { eager: true });
const ImageFlags = Object.values(setImageFlags).map(mod => mod.default);

export default function App() {
  const [check, setcheck] = useState([false, false]);
  let [count,setCount] = useState(0);
  let [count1,setCount1] = useState(0);
  const [isHovered, setisHovered] = useState({
    isHovered: false,
    isHovered1: false,
    isHovered2: false,
    isHovered3: false
  });

  const [isPressed, setisPressed] = useState({
    isPressed: false,
    isPressed1: false,
    isPressed2: false,
    isPressed3: false
  });
  
  const [changenewrule, setchangenewrule] = useState(false);
  const keyspressed = ['isPressed', 'isPressed1', 'isPressed2', 'isPressed3'];
  
  const changeisPressed = (entry) => {
    const checkKey = keyspressed[entry];
    if (checkKey) {  
      setisPressed(prevType => {
        const newrule = { ...prevType };
        keyspressed.forEach(key => {
          newrule[key] = false;
        });
        newrule[checkKey] = changenewrule;
        setchangenewrule(!changenewrule);
        return newrule;
      });
    }
  };

  const checkisHovered = (entry) => {
    return { 
      display: 'flex',
      color: 'rgb(171,171,171)',
      cursor: 'pointer',
      borderBottom: entry ? '2px solid yellow' : '1px solid #555',
      paddingBottom: '10px',
      gap:'5px',
      alignItems:'center'
    };
  };

  const [Value, setValue] = useState([]);
  const [textval, settextval] = useState({
    inputval: "",
    memoryflag: "",
    memorycurrency: "",
    memoryrate: "",
    memoryflag1: "",
    memorycurrency1: "",
    yesterdaymemoryrate: "",
    memoryrate1: "",
    baserate: "",
    baseflag: "",
    basecurrency: ""
  });

  const [ruleslist, setruleslist] = useState({
    isCheckedsend: false,
    isCheckedreceive: false,
    isActive: false,
    isEmpty: false,
    isPressed: false,
    isPressed1: false,
    isSwitched: false
  });

  const [Fovaritelist, setFovaritelist] = useState(Array(37).fill(false));
  const [Fovaritelist1, setFovaritelist1] = useState(Array(37).fill(false));
  
  const [statisticsRules, setStatisticsRules] = useState({
    isChecked: false,
    isChecked1: false,
    isChecked2: false,
    isChecked3: false,
    isChecked4: false,
    isChecked5: false
  });

  const today = new Date();
  const formatDate = (date) => date.toISOString().split('T')[0];
  const getPastDates = (type, value) => {
    const newDate = new Date(today);
    if (type === 'day') newDate.setDate(newDate.getDate() - value);
    if (type === 'week') newDate.setDate(newDate.getDate() - (7 * value));
    if (type === 'month') newDate.setMonth(newDate.getMonth() - value); 
    if (type === 'year') newDate.setFullYear(newDate.getFullYear() - value);  
    return formatDate(newDate);
  };

  const dateslist = [
    getPastDates('day', 1),
    getPastDates('day', 2),
    getPastDates('week', 1),
    getPastDates('month', 1),
    getPastDates('month', 3),
    getPastDates('year', 1),
    getPastDates('year', 5),
  ];
   
  useEffect(() => {
    const promises = dateslist.map((date) =>
      fetch(`https://api.frankfurter.dev/v1/${date}?base=USD`)
        .then(res => {
          if (!res.ok) throw new Error("fail");
          return res.json();
        })
    );
    
    Promise.all(promises)
      .then(data => {
        setValue(data);
      });
  }, []); 
  
  return (
    <>
      <div style={{ display: 'flex', height: '50px', width: '100%', justifyContent: 'space-between' }}>
        <img style={{ display: 'flex', marginLeft: '20px ', height: '50px', width: '130px' }} src={ImageNormal && ImageNormal[ImageNormal.length - 2]} alt="" />
        <span style={{ display: 'flex', marginRight: '20px ', alignItems: 'center', height: '50px', width: '200px', color: 'rgb(81,81,81)', fontSize: '11px', fontFamily: 'customfont' }}>55 CURRENCIES &#183; EOD &#183; ECB DATA</span>
      </div>
       
      <CardsSlider todayValue={Value[0]} yesterdayValue={Value[1]} />
      <MiddleContainer 
        todayValue={Value[0]} 
        yesterdayValue={Value[1]} 
        datarules={ruleslist} 
        setdatarules={setruleslist} 
        text={textval}  
        settext={settextval} 
        Favorite={Fovaritelist} 
        setFavorite={setFovaritelist} 
        Fovarite1={Fovaritelist1} 
        setFavorite1={setFovaritelist1} 
        checks={check} 
        setchecks={setcheck}
        counterFavorite = {count}
        setcounterFavorite = {setCount}
        counterFavorite1 = {count1}
        setcounterFavorite1 = {setCount1}
      />
       
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',         
        maxWidth: '900px',         
        margin: '20px', 
        boxSizing: "border-box",
        padding: '0 10px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'row', fontFamily: 'customfont', gap: '40px' }}>
          <span onClick={() => changeisPressed(0)} onMouseEnter={() => setisHovered(prevstate => ({ ...prevstate, isHovered: true }))} onMouseLeave={() => setisHovered(prevstate => ({ ...prevstate, isHovered: false }))} style={checkisHovered(isHovered.isHovered)}>HISTORY</span>
          <span onClick={() => changeisPressed(1)} onMouseEnter={() => setisHovered(prevstate => ({ ...prevstate, isHovered1: true }))} onMouseLeave={() => setisHovered(prevstate => ({ ...prevstate, isHovered1: false }))} style={checkisHovered(isHovered.isHovered1)}>COMPARE</span>
          <span onClick={() => changeisPressed(2)} onMouseLeave={() => setisHovered(prevstate => ({ ...prevstate, isHovered2: false }))} style={checkisHovered(isHovered.isHovered2)}>FAVORITE <span style={{fontFamily:'customfont',color:"white",background:'#4b5427e3',border:"5px solid #4b5427e3",borderRadius:'32px',fontSize:"13px"}}>{count}</span>
          </span>
          <span onClick={() => changeisPressed(3)} onMouseEnter={() => setisHovered(prevstate => ({ ...prevstate, isHovered3: true }))} onMouseLeave={() => setisHovered(prevstate => ({ ...prevstate, isHovered3: false }))} style={checkisHovered(isHovered.isHovered3)}>LOG  <span style={{fontFamily:'customfont',color:"white",background:'#4b5427e3',border:"5px solid #4b5427e3",borderRadius:'32px',fontSize:"13px"}}>{count1}</span></span>
        </div>
        <hr style={{
          display: 'flex', 
          borderBottom: "2px solid #555", 
          maxWidth: '900px',
          width: '100%',
          marginLeft: '-20px',
          height: '1px',
        }} />
      </div>
       
      {isPressed.isPressed && <History alldates={Value} savedval={textval} setrules={setStatisticsRules} rules={statisticsRules} />}
      {isPressed.isPressed1 && <Compair alldates={Value} savedval={textval} datarules={ruleslist} Fovarite={Fovaritelist} Fovarite1={Fovaritelist1} />}
    </>
  );
}