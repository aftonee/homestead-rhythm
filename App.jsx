import { useEffect, useState } from 'react'

const quotes = [
  "Live gently upon this earth.",
  "Small daily steps grow a beautiful life.",
  "Tend what you love with patience.",
  "A slow life is a full life.",
  "Bloom where you are planted."
]

const starter = [
  { id: 1, text: "Collect eggs", done: false, time: "Morning" },
  { id: 2, text: "Feed animals", done: false, time: "Morning" },
  { id: 3, text: "Water garden", done: false, time: "Evening" }
]

export default function App(){
  const [tasks,setTasks]=useState(starter)
  const [quote,setQuote]=useState("")

  useEffect(()=>{
    const today=new Date().toDateString()
    const saved=localStorage.getItem("quote")
    if(saved){
      const q=JSON.parse(saved)
      if(q.date===today){
        setQuote(q.text)
        return
      }
    }
    const q=quotes[Math.floor(Math.random()*quotes.length)]
    setQuote(q)
    localStorage.setItem("quote",JSON.stringify({date:today,text:q}))
  },[])

  const toggle=(id)=>{
    setTasks(tasks.map(t=>t.id===id?{...t,done:!t.done}:t))
  }

  return (
    <div style={{padding:20}}>
      <h1>🌿 Homestead Rhythm</h1>
      <p style={{fontStyle:'italic'}}>{quote}</p>

      <h3>Tasks</h3>
      {tasks.map(t=>(
        <div key={t.id}>
          <input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)} />
          {t.text}
        </div>
      ))}
    </div>
  )
}
