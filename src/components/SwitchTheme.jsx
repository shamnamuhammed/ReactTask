import React,{useState} from 'react'

function SwitchTheme() {
    const [isOn,setIsOn]=useState(false)
    const handleClick=()=>{setIsOn (!isOn)}
    return (
        <div style ={{backgroundColor: isOn? "white":"black",
            height:"100vh",
            display :"flex",
            justifyContent:"center",
            alignItems:"center"
        }}>
            <button onClick={handleClick}
            style={{Color :isOn? "black":"white"}}>{isOn?"ON":"OFF"} </button>
        </div>
    )
}

export default SwitchTheme