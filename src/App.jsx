import Inputbox from './components/Inputbox.jsx';
import useCurrancyInfo from './hooks/useCurrancyInfo';
import {useState,  } from "react";

function App() {
 
  const [ammount, setAmmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmmount, setConvertedAmmount] = useState(0);
  const curranacyInfo = useCurrancyInfo(from);
  const options = Object.keys(curranacyInfo);

   const swap=()=>{
    setFrom(to);
    setTo(from);
    setConvertedAmmount(ammount);
    setAmmount(convertedAmmount);

   }
   const convert=()=>{
     setConvertedAmmount(ammount * curranacyInfo[to]);
   }

 return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert();
                           
                        }}
                    >
                        <div className="w-full mb-1">
                            <Inputbox
                                label="From"
                                ammount={ammount}
                                currencyOptions={options}
                                onCurrencyChange={(currency)=>setAmmount(ammount)} 
                                selectCurrency={from}
                                onAmmountChange={(value)=>setAmmount(value)}
                                
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <Inputbox
                                label="To"
                                ammount={convertedAmmount}
                                currencyOptions={options}
                                onCurrencyChange={(currency)=>setTo(currency)}
                                selectCurrency={to}
                                onAmmountChange={(value)=>setConvertedAmmount(value)}
                                ammountDisabled={true}
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg "
                        onClick={convert}
                        >
                            Convert {from.toUpperCase()} to {to.toUpperCase()}  
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
 }
export default App
