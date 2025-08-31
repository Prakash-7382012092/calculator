import React, { useState, useEffect } from 'react'
import './App.css';

function App() {
  const [value,setValue] = useState('');
  const [calcWidth, setCalcWidth] = useState("20%"); // default desktop width

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 600) {
        setCalcWidth("100%");  // mobile
      } else {
        setCalcWidth("20%");   // desktop
      }
    };

    // call once on load
    handleResize();

    // listen for window resize
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="container-fluid">
        <center>
          <br/><br/><br/>
          <div className="calculator" style={{ width: calcWidth }}>
            <h3 className='text-center text-white'>Calculator</h3>
            <form>
              <div className='display'>
                <input type='text' value={value} readOnly/>
              </div>
              <div>
                <input type='button' value="AC" onClick={() => setValue('')}/>
                <input type='button' value="DE" onClick={() => setValue(value.slice(0, -1))}/>
                <input type='button' value="." onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="/" onClick={e=>setValue(value + e.target.value)}/>
              </div>
              <div>
                <input type='button' value="7" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="8" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="9" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="*" onClick={e=>setValue(value + e.target.value)}/>
              </div>
              <div>
                <input type='button' value="4" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="5" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="6" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="+" onClick={e=>setValue(value + e.target.value)}/>
              </div>
              <div>
                <input type='button' value="1" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="2" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="3" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="-" onClick={e=>setValue(value + e.target.value)}/>
              </div>
              <div>
                <input type='button' value="00" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' value="0" onClick={e=>setValue(value + e.target.value)}/>
                <input type='button' className='equal' value="=" onClick={()=>{
                  try {
                    setValue(eval(value).toString())
                  } catch {
                    setValue("Error")
                  }
                }}/>
              </div>
            </form>
          </div>
        </center>
      </div>

      <br/><br/>
      <div className="footer">
        <h3 className='text-center'>Created by Prakash Konga</h3>
      </div>
    </>
  )
}

export default App
