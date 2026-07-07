import { useState, useEffect } from 'react';
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export default function History({ savedval }) {
    const [loading, setLoading] = useState(false);
    const tocurrency = savedval?.memorycurrency1 || "";
    const fromcurrency = savedval?.memorycurrency || "";
    const yesterdayRate = Number(savedval?.yesterdaymemoryrate) || 0;
    const todayRate = Number(savedval?.memoryrate1) || 0;
    const change = todayRate - yesterdayRate;
    const percentageChange = yesterdayRate !== 0 ? ((todayRate - yesterdayRate) / yesterdayRate) * 100 : 0;
    
    const [ChartDates, setChartDates] = useState([]);
    const [ChartRates, setChartRates] = useState([]);
    
    const [isCheckedlist, setisCheckedlist] = useState({
        isChecked: false,
        isChecked1: false,
        isChecked2: true,
        isChecked3: false,
        isChecked4: false,
        isChecked5: false
    });

    useEffect(() => {
        if (!fromcurrency || !tocurrency) return;
        setLoading(true);
        const today = new Date();
        const endDate = today.toISOString().split("T")[0];
        const startDateObj = new Date();
        
        let limit = 30;
        if (isCheckedlist.isChecked) limit = 1;
        else if (isCheckedlist.isChecked1) limit = 7;
        else if (isCheckedlist.isChecked2) limit = 30;
        else if (isCheckedlist.isChecked3) limit = 90;
        else if (isCheckedlist.isChecked4) limit = 365;
        else if (isCheckedlist.isChecked5) limit = 1825;

        startDateObj.setDate(today.getDate() - limit);
        const startDate = startDateObj.toISOString().split('T')[0];
        
        fetch(`https://api.frankfurter.dev/v1/${startDate}..${endDate}?from=${fromcurrency}&to=${tocurrency}`)
            .then(res => {
                if (!res.ok) throw new Error('failed to fetch chart data');
                return res.json();
            })
            .then(data => {
                if (data.rates) {
                    const dates = Object.keys(data.rates);
                    const rates = dates.map(date => data.rates[date][tocurrency]);
                    setChartDates(dates);
                    setChartRates(rates);
                }
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [isCheckedlist, fromcurrency, tocurrency]);

    const keys = ['isChecked', 'isChecked1', 'isChecked2', 'isChecked3', 'isChecked4', 'isChecked5'];

    const mainrules = (entry) => {
        const checkedKey = keys[entry];
        if (checkedKey) {
            setisCheckedlist(() => {
                const newrule = {};
                keys.forEach(key => {
                    newrule[key] = key === checkedKey;
                });
                return newrule;
            });
        }
    };

    
    const headerstyle = () => ({
        display: 'flex',
        flex:'0.2',
        
        height: '70px',
        background: '#181818', 
        borderRadius: '12px',
        flexDirection: "column",
        gap: '4px',
        paddingLeft: '14px',
        alignItems: 'start',
        justifyContent: 'center',
        boxSizing: 'border-box'
    });

    const mainstyle1 = () => ({
        fontFamily: 'customfont, sans-serif',
        color: '#6e6e6e', 
        fontSize: '11px',
        fontWeight: 'bold',
        letterSpacing: '0.5px'
    });

    const mainstyle2 = (isChange, isGreen) => ({
        fontFamily: 'customfont, sans-serif',
        color: isChange ? (isGreen ? '#76b947' : '#ff4a4a') : '#e0e0e0', // لون أخضر أو أحمر للكروت حسب التغير
        fontSize: '14px',
        fontWeight: 'bold',
        
        width:'80px'
});

    const ShortCutCardLeft = ({ title, value, isChange, isGreen }) => (
        <div style={headerstyle()}>
            <span style={mainstyle1()}>{title}</span>
            <span style={mainstyle2(isChange, isGreen)}>{value}</span>
        </div>
    );

    const RightsideCardstyle = (isActive, check) => ({
        display: 'flex',
        padding: '6px 14px',
        background: isActive ? '#333333' : '#1e1e1e', 
        color: isActive ? '#ffffff' : '#666666',
        borderTopLeftRadius: check === false ? '6px' : '0px',
        borderTopRightRadius: check === true ? '6px' : '0px',
        borderBottomLeftRadius: check === false ? '6px' : '0px',
        borderBottomRightRadius: check === true ? '6px' : '0px',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'customfont, sans-serif',
        fontSize: "11px",
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        border: '1px solid #252525',
        marginLeft: '-1px' 
    });

    const ShortCutCardRight = ({ title, check, press, isActive }) => (
        <span onClick={press} style={RightsideCardstyle(isActive, check)}>{title}</span>
    );

    const dataForChart = {
        labels: ChartDates,
        datasets: [
            {
                label: `${fromcurrency}/${tocurrency}`,
                data: ChartRates,
                borderColor: '#9cc343', 
                borderWidth: 2,
                fill: true,
                backgroundColor: (context) => {
                    const canvas = context.chart.canvas;
                    const ctx = canvas.getContext("2d");
                    if (!ctx || !context.chart.chartArea) return 'transparent';
                    const { top, bottom } = context.chart.chartArea;
                    const gradient = ctx.createLinearGradient(0, top, 0, bottom);
                    gradient.addColorStop(0, 'rgba(156, 195, 67, 0.25)');
                    gradient.addColorStop(1, 'rgba(156, 195, 67, 0.0)');
                    return gradient;
                },
                tension: 0.1,
                pointRadius: 0, 
                pointHoverRadius: 4
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: { 
                grid: { display: false }, 
                ticks: { color: '#444', font: { size: 10 } } 
            },
            y: { 
                grid: { color: '#161616', drawBorder: false }, 
                ticks: { color: '#444', font: { size: 10 } } 
            }
        }
    };

    return (
        <div style={{ width: '100%', maxWidth: '900px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '12px', borderRadius: '16px' }}>
            
            
            <div style={{ display: 'flex', width: '100%', justifyContent: "space-between", flexDirection: "row", flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
                
                
                <div style={{ display: 'flex', flex: '1', minWidth: '320px', flexDirection: 'row', gap: '8px' }}>
                    <ShortCutCardLeft title="OPEN" value={yesterdayRate.toFixed(4)} isChange={false} />
                    <ShortCutCardLeft title="LAST" value={todayRate.toFixed(4)} isChange={false} />
                    <ShortCutCardLeft title="CHANGE" value={(change >= 0 ? "+" : "") + change.toFixed(4)} isChange={true} isGreen={change >= 0} />
                    <ShortCutCardLeft title="% CHANGE" value={(change >= 0 ? "▲ +" : "▼ ") + `${percentageChange.toFixed(2)}%`} isChange={true} isGreen={change >= 0} />
                </div>
                
                
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', borderRadius: '6px', overflow: 'hidden' }}>
                    <ShortCutCardRight check={false} title='1D' press={() => mainrules(0)} isActive={isCheckedlist.isChecked} />
                    <ShortCutCardRight check={null} title='1W' press={() => mainrules(1)} isActive={isCheckedlist.isChecked1} />
                    <ShortCutCardRight check={null} title='1M' press={() => mainrules(2)} isActive={isCheckedlist.isChecked2} />
                    <ShortCutCardRight check={null} title='3M' press={() => mainrules(3)} isActive={isCheckedlist.isChecked3} />
                    <ShortCutCardRight check={null} title='1Y' press={() => mainrules(4)} isActive={isCheckedlist.isChecked4} />
                    <ShortCutCardRight check={true} title='5Y' press={() => mainrules(5)} isActive={isCheckedlist.isChecked5} />
                </div>
            </div>

            
            <div style={{ width: '100%', height: '320px',flexShrink:1, background: '#111111', padding: '20px 15px 15px 15px', borderRadius: '14px', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', position: 'relative', border: '1px solid #1c1c1c' }}>
                
                
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '10px', padding: '0 5px' }}>
                    <span style={{ color: '#ffffff', fontFamily: 'customfont, sans-serif', fontSize: '13px', fontWeight: 'bold' }}>
                        {fromcurrency}/{tocurrency}
                    </span>
                    <span style={{ color: '#666', fontFamily: 'customfont, sans-serif', fontSize: '11px' }}>
                        {todayRate.toFixed(4)} · REAL-TIME DATA
                    </span>
                </div>

                <div style={{ flex: 1, width: '100%', height: '100%', position: 'relative' }}>
                    {loading ? (
                        <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ color: '#9cc343', fontFamily: 'customfont', fontSize: '13px' }}>Loading Chart...</span>
                        </div>
                    ) : ChartDates.length === 0 ? (
                        <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ color: '#444', fontFamily: 'customfont', fontSize: '13px' }}>No Data Available</span>
                        </div>
                    ) : (
                        <Line data={dataForChart} options={chartOptions} />
                    )}
                </div>
            </div>
        </div>
    );
}