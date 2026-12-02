import { useEffect, useState } from "react"

interface Root {
    userId: number
    id: number
    title: string
    completed: boolean
}
export const ListaCose = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts'
    const [data, setData] = useState<Root[]>([])

    const prendiDati = async () => {
        const response = await fetch(url)
        const data = await response.json()
        setData(data)
    }

    useEffect(() => {
        prendiDati()
    },[])

    return <div>
        <ul>
            {data.map((item) => {
                return <li key={item.id}>{item.title} {item.completed ? '✓' : '✗'}</li>
            })}
        </ul>
    </div>
}