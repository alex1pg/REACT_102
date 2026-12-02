import { useEffect, useState } from "react"

export const Counter = () => {
    const [count, setCount] = useState<number>(0)

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCount((prev) => prev + 1)
        }, 1000)

        return () => clearInterval(intervalId)
    },[])

    return <div>
       <p>{count}</p> 
    </div>
}