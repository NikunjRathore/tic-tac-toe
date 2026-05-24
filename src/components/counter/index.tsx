import React,{ useState , useEffect} from "react";


const Counter:React.FC= ()=> {
    const [value, setvalue] = useState(0); // Use hooks in top always

    useEffect(()=>{
        console.log('Counter mounted');

        return function() {
            console.log('Counter Unmounted');
        } // called up only while unmounting stores function and execute only at the time of wrapping up mount hook
        // return console.log('Counter unmounted'); if u do this react don't store it until it wraps up just return it simply
    }, []);
    
    useEffect(()=>{
        console.log('Counter updated');
    }, [value])

    const handleIncreament=()=>{
        setvalue(value+1);
    }
    const handleDecreament=()=>{
        if(value===0)return;
        setvalue(value-1);
    }

    return (
        <div>
            <h1>{value}</h1>
            <button onClick={handleIncreament}> Increase</button>
            <button onClick={handleDecreament}> Decrease</button>
        </div>
    )
}

export default Counter;