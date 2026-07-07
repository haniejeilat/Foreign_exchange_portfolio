import { useState } from 'react';

const setImageFlags = import.meta.glob('./assets/flags/*.{png,svg,webp,jpg,jpeg}', { eager: true });
const setImageNormal = import.meta.glob('./assets/images/*.{png,svg,webp,jpg,jpeg}', { eager: true });
const seteditedimages = import.meta.glob('./assets/edited/*.{png,svg,webp,jpg,jpeg}', { eager: true });
const ImageNormal = Object.values(setImageNormal).map((mode) => mode.default);
const ImageFlags = Object.values(setImageFlags).map((mode) => mode.default);
const editedimages = Object.values(seteditedimages).map((mode) => mode.default);

export default function MiddleContainer({ todayValue, yesterdayValue, datarules, setdatarules, text, settext, setFavorite, Favorite, Fovarite1, setFavorite1, checks, setchecks,setcounterFavorite,counterFavorite,setcounterFavorite1,counterFavorite1}) {
  
 
  const [currentSendIdx, setCurrentSendIdx] = useState(36);
  const [currentRecIdx, setCurrentRecIdx] = useState(36);  

  const handleClick = (receive = null) => {
    setdatarules(datarules => {
      if (receive === 0) return { ...datarules, isCheckedsend: !datarules.isCheckedsend };
      if (receive === 1) return { ...datarules, isCheckedreceive: !datarules.isCheckedreceive };
      if (receive === 2) return { ...datarules, isActive: false };
      if (receive === 3) return { ...datarules, isEmpty: true };
      if (receive === 4) return { ...datarules, isPressed: !datarules.isPressed };
      if (receive === 5) return { ...datarules, isPressed1: true };
      if (receive === 6) return { ...datarules, isSwitched: !datarules.isSwitched };
      return datarules;
    });
  };

  
  
  const handleFovarite = (entry, passVal = checks[0]) => {
    setFavorite(prevType => {
      const isAlreadyFavorite = prevType[entry] === true;
      if (passVal === true && !isAlreadyFavorite) {
        setcounterFavorite(prevCounter => prevCounter + 1);
      } 
      else if (passVal === false && isAlreadyFavorite) {
        setcounterFavorite(prevCounter => Math.max(0, prevCounter - 1));
      }
      const update = [...prevType];
      update[entry] = passVal; 
      return update;
    });
  };

  const handleFovarite1 = (entry, passVal = checks[1]) => {
    setFavorite1(prevType => {
      const isAlreadyFavorite = prevType[entry] === true;
      const update = [...prevType];
      update[entry] = passVal; 
      return update;
    });
  };

  const logpress = () => {
   setcounterFavorite1(val => val + 1);
  };

  const handleValue = (e = null, index = null, val = null) => {
    let targetName = '';
    let targetValue = '';

    if (e && e.target) {
      targetName = e.target.name;
      targetValue = e.target.value;
    }

    settext(prevText => {
      if (index === 0) return { ...prevText, [targetName]: targetValue };
      if (index === 1) return { ...prevText, memoryflag: val };
      if (index === 2) return { ...prevText, memorycurrency: val };
      if (index === 3) return { ...prevText, memoryflag1: val };
      if (index === 4) return { ...prevText, memorycurrency1: val };
      if (index === 5) return { ...prevText, memoryrate: Number(val) };
      if (index === 6) return { ...prevText, memoryrate1: Number(val) };
      if (index === 7) return { ...prevText, yesterdaymemoryrate: Number(val) };
      return prevText;
    });
  };

  const handleswitch = () => {
    settext(prevText => ({
      ...prevText,
      memorycurrency: prevText.memorycurrency1,
      memoryflag: prevText.memoryflag1,
      memoryrate: prevText.memoryrate1,
      memorycurrency1: prevText.memorycurrency,
      memoryflag1: prevText.memoryflag,
      memoryrate1: prevText.memoryrate
    }));
    
    const temp = currentSendIdx;
    setCurrentSendIdx(currentRecIdx);
    setCurrentRecIdx(temp);
  };

  const sendreceivebox = () => {
    return {
      display: 'flex',
      flex: '1',
      minWidth: '280px',
      maxWidth: '100%',
      height: '100px',
      background: 'rgb(61,61,61)',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderRadius: '16px',
      padding: '0 15px',
      position: 'relative',
      boxSizing: 'border-box'
    };
  };

  const fatherflagscards = (isChecked) => {
    return {
      display: isChecked ? 'flex' : 'none',
      flexDirection: 'column',
      position: 'absolute',
      background: "rgb(81,81,81)",
      zIndex: '50',
      right: '15px',
      top: '85px',
      borderRadius: '8px',
      height: '350px',
      width: '120px',
      overflowY: 'auto',
      gap: '10px',
      padding: '10px 0',
      boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
    };
  };

  const divcardscontainer = () => {
    return {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'customfont',
      color: 'white',
      gap: '10px',
      cursor: 'pointer',
      padding: '5px 0'
    };
  };

  const flagscontainer = () => {
    return {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'customfont',
      fontSize: '16px',
      color: 'white',
      gap: '10px',
      width: '100px',
      height: '40px',
      background: 'rgb(81,81,81)',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer'
    };
  };

  const imgstyle = () => {
    return { width: '25px', height: '25px', borderRadius: "16px" };
  };

  const defaultFlag = ImageFlags[ImageFlags.length - 2];
  const defaultCurrency = "USD";

  const result = text.memoryrate && text.memoryrate1 && text.inputval
    ? (Number(text.inputval) * (text.memoryrate1 / text.memoryrate)).toFixed(2)
    : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '900px', margin: '0 auto', padding: '15px', boxSizing: 'border-box', color: 'white' }}>

      <div style={{ display: 'flex', fontSize: '20px', color: 'white', fontFamily: 'customfont', marginBottom: '15px', justifyContent: 'start', alignItems: 'center' }}>
        CHECK THE RATE
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: '100%',
        background: 'rgb(51,51,51)',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '20px',
        padding: '20px',
        borderTopLeftRadius: '10px',
        borderTopRightRadius: '10px',
        boxSizing: 'border-box'
      }}>

        <div style={sendreceivebox()}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
            <span style={{ fontSize: '13px',fontFamily:'customfont', color: '#ccc' }}>SEND</span>
            <input
              name="inputval"
              value={text.inputval || ''}
              onChange={(e) => { handleValue(e, 0); handleClick(3); }}
              type="text"
              style={{ background: 'transparent',fontFamily:'customfont', border: 'none', borderBottom: '1px solid #999', color: 'white', outline: 'none', fontSize: '16px', width: '120px' }}
            />
          </div>
          <button onClick={() => handleClick(0)} style={flagscontainer()}>
            <img style={imgstyle()} src={text.memoryflag || defaultFlag} alt="" />
            <span>{text.memorycurrency || defaultCurrency}</span>
          </button>

          <div style={fatherflagscards(datarules.isCheckedsend)}>
            <div
              onClick={() => {
                handleClick(0);
                handleValue(null, 2, "USD");
                handleValue(null, 1, defaultFlag);
                handleValue(null, 5, 1);
                setCurrentSendIdx(36);
                handleFovarite(36); 
              }}
              style={divcardscontainer()}
            >
              <img style={imgstyle()} src={defaultFlag} alt="" />
              <span>USD</span>
            </div>
            {todayValue && yesterdayValue && yesterdayValue.rates && Object.entries(todayValue.rates).map(([currency, rate], index) => (
              <div
                key={`send-${index}`}
                onClick={() => {
                  handleClick(0);
                  handleValue(null, 2, currency);
                  handleValue(null, 1, ImageFlags[index]);
                  handleValue(null, 5, rate);
                  setCurrentSendIdx(index);
                  handleFovarite(index);
                }}
                style={divcardscontainer()}
              >
                <img style={imgstyle()} src={ImageFlags[index]} alt="" />
                <span>{currency}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            onClick={() => handleswitch()}
            style={{ background: 'rgb(71,71,71)', borderRadius: '8px', transform: 'rotate(90deg)', width: '35px', padding: '5px', height: '35px', cursor: 'pointer' }}
            src={ImageNormal[7]}
            alt="switch"
          />
        </div>

        <div style={sendreceivebox()}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
            <span style={{ fontSize: '13px',fontFamily:'customfont', color: '#ccc' }}>RECEIVE</span>
            <span style={{ fontSize: '16px', fontWeight: 'bold' ,fontFamily:'customfont'}}>{result}</span>
          </div>
          <button onClick={() => handleClick(1)} style={flagscontainer()}>
            <img style={imgstyle()} src={text.memoryflag1 || defaultFlag} alt="" />
            <span>{text.memorycurrency1 || defaultCurrency}</span>
          </button>

          <div style={fatherflagscards(datarules.isCheckedreceive)}>
            <div
              onClick={() => {
                handleClick(1);
                handleValue(null, 4, "USD");
                handleValue(null, 3, defaultFlag);
                handleValue(null, 6, 1);
                setCurrentRecIdx(36);
                handleFovarite1(36);
              }}
              style={divcardscontainer()}
            >
              <img style={imgstyle()} src={defaultFlag} alt="" />
              <span>USD</span>
            </div>
            {todayValue && yesterdayValue && yesterdayValue.rates && Object.entries(todayValue.rates).map(([currency, rate], index) => (
              <div
                key={`receive-${index}`}
                onClick={() => {
                  handleClick(1);
                  handleValue(null, 4, currency);
                  handleValue(null, 3, ImageFlags[index]);
                  handleValue(null, 6, rate);
                  handleValue(null, 7, yesterdayValue.rates[currency]);
                  setCurrentRecIdx(index);
                  handleFovarite1(index);
                }}
                style={divcardscontainer()}
              >
                <img style={imgstyle()} src={ImageFlags[index]} alt="" />
                <span>{currency}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <hr style={{ width: '100%', maxWidth: '900px', background: 'rgb(111,111,111)', border: 'none', height: '1px', margin: 0 }} />

      <div style={{
        display: 'flex',
        background: 'rgb(61,61,61)',
        minHeight: '50px',
        borderBottomLeftRadius: '16px',
        borderBottomRightRadius: '16px',
        width: '100%',
        color: 'rgb(101,101,101)',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '12px',
        boxSizing: 'border-box',
        padding: '6px 15px'
      }}>

        <div style={{ display: 'flex', flex: '1 1 auto', alignItems: 'center', minWidth: '200px' }}>
          <span style={{ display: datarules.isEmpty ? 'flex' : 'none', fontFamily: 'customfont', color: 'white', fontSize: '14px', fontWeight: '500' }}>
            {text.inputval} {text.memorycurrency || defaultCurrency} = {result} {text.memorycurrency1 || defaultCurrency}
          </span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
          <button 
            onClick={() => { 
              handleClick(4); 
              
              setchecks(prev => {
                const nextChecks = [!prev[0], !prev[1]];
                handleFovarite(currentSendIdx, nextChecks[0]);
                handleFovarite1(currentRecIdx, nextChecks[1]);
                return nextChecks;
              });
            }} 
            style={{ display: 'flex', background: '#ccff00', justifyContent: 'center', alignItems: 'center', width: '110px', height: '34px', border: 'none', borderRadius: '8px', gap: '6px', cursor: 'pointer', transition: 'all 0.2s' }}
          >
            <span style={{ fontSize: '16px', position: 'relative', bottom: '1px', color: datarules.isPressed ? '#000000' : '#56690a' }}>{datarules.isPressed ? '★' : '☆'}</span>
            <span style={{ fontSize: '11px', color: 'black', fontFamily: 'customfont', fontWeight: 'bold' }}>FAVORITE</span>
          </button>

          <button onClick={() => { handleClick(5); handleClick(6); logpress();}} style={{ display: 'flex', fontFamily: 'customfont', padding: '0 14px', background: 'rgb(71,71,71)', height: '34px', border: '1px solid #ccff00', color: 'white', justifyContent: 'center', alignItems: 'center', borderRadius: '8px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s' }}>
            LOG CONVERSION
          </button>
        </div>
      </div>

    </div>
  );
}