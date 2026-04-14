/* 1.3: Course Information step 3
const Header = (props) => {
return(
<div><h1>{props.h.co.course_name}</h1></div>
)
}
const Part =(props) => {
  return(
    <p>{props.name} {props.ex}</p>
  )
}
const Content =(props) => {
  return(
        <div>
        {props.pt.parts.map(p => <Part name={p.name} ex={p.exercises}/>)}
        </div>
  )
}
const Total = (props) => {
  return(
    <div><p>Number of exercises 
{props.t.parts[0].exercises+props.t.parts[1].exercises+props.t.parts[2].exercises}</p></div>

  )
}
const App = () => {
  const info ={
      co : { course_name : 'Half Stack application development' },
     parts : [
                { name: 'Fundamentals of React',exercises : 10},
                { name: 'Using props to pass data', exercises : 7 },
                { name:  'State of a component', exercises : 14 }
              ]
                  }
  return (
    <div>
      <Header  h={info}/>
      <Content pt={info}/>
      <Total t= {info} />
    </div>
  )
}

export default App
*/

import { useState } from "react";

/*
const App = ({counter}) =>{
return(
  <div>{counter}</div>
)
}
export default App
*/
/*
const App = () => {
  const [counter, setCounter] = useState(0)
setTimeout ( ()=>{
  setCounter(counter + 100)
 } ,1000
)
 console.log('rendering...', counter)
  return(
    <div>counter is :{counter}</div>
  )
}
export default App
*/
/*
const App = () => {
  const [counter , setCounter] = useState(0)
  const clickme = () =>{
    console.log('click here')
  }
  return (
    <div>
<div>{counter}</div>
<button onClick={() => setCounter(counter +1)}>Plus</button>
<button onClick={() => setCounter(counter - 1)}>Minus</button>
<button onClick={() => setCounter(counter * 2)}>Double</button>
<button onClick={() => setCounter(0)}>REset</button>
</div>
  )
}
export default App
*/
/*
const App = () =>{
  const [counter , setCounter] = useState(0)
  return(
<div>
  <div>{counter}</div>
  <button onClick={()=>setCounter(counter + 1)}>pulse</button>
</div>
  )
}
export default App
*/
/*
const Display = (props) =>{
    return(
      <div>{props.name}</div>
    )
}
const Button_working= (props) =>{
  return(
    <button onClick={props.onClick}>{props.text}</button>
  )
}
const App = () =>{
  const [counter, setCounter] = useState(0)
const bplus = () =>{
  setCounter(counter + 1)
      console.log("Value after render Plus:", counter)


}
const bminu = () =>{
  setCounter(counter - 1)
      console.log("Value after render Minus:", counter)


}
const brest = () =>{
  useState(0)
      console.log("Value Reset:", counter)


}
  return (
<div>
< Display name={counter} />
  <Button_working onClick={bplus} text='Plus' />
  <Button_working onClick={bminu} text='Minus' />
  <Button_working onClick={brest} text='Reset' />

</div>
  )
}
export default App
*/
/*
const App = () => {
  const [clicks, setClick] = useState({left : 0 , right : 0})
  const handleclick = () => {setClick({...clicks, left:clicks.left + 5})}
  return(
<div>
  <div>{clicks.left}</div>
  <div>{clicks.right}</div>
<button onClick={handleclick}>clickhere</button>
</div>
  )
}
export default App
*/
/*
const App = () => {
  const [left , setLeft] =useState(0)
  const [right , setRight] = useState(0)
  const [clicks, setClick] = useState([])
  const left_click = () => { 
    setLeft(left +1)
    setClick (clicks.concat(5))
   }
const right_click = () => {
  setRight( right +1)
  setClick(clicks.concat(10))
}
  return(
<div>
<div>{left}</div>
<div>{right}</div>
<div>{clicks.join(' ')}</div>
<button onClick={left_click}>left</button>
<button onClick={right_click}>Right</button>
</div>
  )
}
export default App
*/
/*
const App = () => {
const [left, setLeft] = useState(0)
const [right, setRight] = useState(0)
const [clicks, setClicks] = useState([])
const [total , setTotal] =useState(0)
const handle_left =() =>{
  const f=left + 1
  console.log('left before', left)
  setLeft(f)
  console.log('left after', left)
  setClicks (clicks.concat('L'))
  setTotal(f+right)
}
const handle_right = () => {
  const r=right + 1
  setRight(r)
  setClicks (clicks.concat('R'))
  setTotal(left+r)
}
return(
  <div>
       <div>{left}</div>
 <button onClick={handle_left}> left</button>
        <div>{right}</div>
<button onClick={handle_right}>Right</button>

    <div>{clicks.join (' ')}</div>
    <div>Total :{total}</div>
  </div>
)
}
export default App
*/
/*
const History = (props) => {
  if (props.allClicks.length === 0) {
    return (
      <div>
        the app is used by pressing the buttons
      </div>
    )
  }

  return (
    <div>
      button press history: {props.allClicks.join(' ')}
    </div>
  )
}
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>
const App = () => {
  const [left, setLeft] = useState(0)
  const [right, setRight] = useState(0)
  const [allClicks, setAll] = useState([])

  const handleLeftClick = () => {
    setAll(allClicks.concat('L'))
    setLeft(left + 1)
  }

  const handleRightClick = () => {
    setAll(allClicks.concat('R'))
    setRight(right + 1)
  }

  return (
    <div>
      {left}

      <Button onClick={handleLeftClick} text='left' />
      <Button onClick={handleRightClick} text='right' />
      {right}
      <History allClicks={allClicks} />
    </div>
  )
}
export default App
*/
/*
const Button = (props) => {
  return (
    <div>
    <button onClick={props.onClick} >{props.text}</button>
    </div>
  )
}
const App = () => {
  const [good, setGood] = useState(0)
  const [natural, setNatural] = useState(0)
  const [bad, setBad] = useState(0)
  const [total, setTotal] = useState([])
const goodb = () =>{
setGood(good+1)
  }
const naturalb = () =>{
 setNatural(natural + 1)
}
const badb = () =>{
 setBad(bad+1)
}
  return(
    <div>
      <h3>give feedback</h3>
<div style={{ display: 'flex', gap: '10px' }}>
<Button onClick={goodb} text="Good"/>
<Button  onClick={naturalb} text="Natural"/>
<Button  onClick={badb} text="Bad"/>
</div>
<div>
  <h3>statistics</h3>
  <p>Good:{good}</p>
  <p>Natural:{natural}</p>
  <p>Bad:{bad}</p>
</div>
</div>
)
}
export default App
*/
/* 1.8: unicafe step 3
const Button = (props) => {
  return (
    <div>
    <button onClick={props.onClick} >{props.text}</button>
    </div>
  )
}
const Statistics  =(props) =>{
  return(
<div>
   <p>Good:{props.good}</p>
    <p>Natural:{props.natural}</p>
     <p>Bad:{props.bad}</p>
      <p>All:{props.all}</p>
  <p>average:{props.avg}</p>
    <p>average:{props.positive}</p>


</div>
  )
}
const App = () => {
  const [good, setGood] = useState(0)
  const [natural, setNatural] = useState(0)
  const [bad, setBad] = useState(0)
const goodb = () =>{
setGood(good+1)
  }
const naturalb = () =>{
 setNatural(natural + 1)
}
const badb = () =>{
 setBad(bad+1)
}
const t= good + bad + natural
const average= t === 0 ?   0 :(good - bad)/t
const positive = t === 0 ?   0 :(good)/t*100
  return(
    <div>
      <h3>give feedback</h3>
<div style={{ display: 'flex', gap: '10px' }}>
<Button onClick={goodb} text="Good"/>
<Button  onClick={naturalb} text="Natural"/>
<Button  onClick={badb} text="Bad"/>
</div>
<div>
  <Statistics  
  avg= {average}  positive={positive}
  good={good} natural={natural} bad={bad}
  all = {good+bad+natural }
/>
</div>

</div>
)
}
export default App
*/
/*
const Button = (props) => {
  return (
    <div>
    <button onClick={props.onClick} >{props.text}</button>
    </div>
  )
}
const Statisticline =(props) => {
  return(
<p>{props.text}{props.statis}</p>
  )
}
const Statistics  =(props) =>{

  if(props.total === 0)
  {
    return(
   <div><p>"no feedback give"</p></div> 
    )
  }
  return(

<div>
<Statisticline text ="Good:"  statis={props.good} />
<Statisticline text ="Natural:" statis={props.natural} />
<Statisticline text ="Bad:" statis={props.bad} />
<Statisticline text ="Total:" statis={props.total}  />
<Statisticline text ="Average:" statis={props.avg}  />
<Statisticline text ="Positive:" statis={props.pos + "%"}  />

</div>
  )
}
const App = () => {
  const [good, setGood] = useState(0)
  const [natural, setNatural] = useState(0)
  const [bad, setBad] = useState(0)
const goodb = () =>{
setGood(good+1)
  }
const naturalb = () =>{
 setNatural(natural + 1)
}
const badb = () =>{
 setBad(bad+1)
}
const t= good + bad + natural
const average= t === 0 ?   0 :(good - bad)/t
const positive = t === 0 ?   0 :(good)/t*100
  return(
    <div>
    <h3>give feedback</h3>
<div style={{ display: 'flex', gap: '10px' }}>
<Button onClick={goodb} text="Good"/>
<Button  onClick={naturalb} text="Natural"/>
<Button  onClick={badb} text="Bad"/>
</div>
<div>
    <Statistics 
    good={good} 
    natural={natural} 
    bad={bad} 
    total = {good+bad+natural }
    avg= {average} 
    pos={positive}
     />
</div>
</div>
)
}
export default App
*/
/*1.12*: anecdotes step 1
const Button =(props)=> {
  return(
    <div>
      <button onClick={props.click}>Next anecdotes</button>

    </div>
  )
}
const App =() =>
{
   const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
  const [selected,setSelected] = useState(0)
  const show_data = () =>{
const nextNumber = Math.floor(Math.random() * anecdotes.length)
  
  // 2. State mein sirf NUMBER save karein
  setSelected(nextNumber)
  }

   return(
<div>
  <div>{anecdotes[selected]}</div>
<Button click={show_data}/>
</div>
  )
}
export default App
*/
/*1.13*: anecdotes step 2
const Button =(props)=> {
  return(
    <div>
      <button onClick={props.click}>Next anecdotes</button>

    </div>
  )
}
const Vote =(props)=> {
  return(
    <div>
      <button onClick={props.vote}>Vote </button>

    </div>
  )
}
const App =() =>
{
   const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
  const [selected,setSelected] = useState(0)
  const [vote, setVote] = useState([0,0,0,0,0,0,0,0])
  const copy = [...vote]
  const show_data = () =>{
const nextNumber = Math.floor(Math.random() * anecdotes.length)
  
  // 2. State mein sirf NUMBER save karein
  setSelected(nextNumber)
  }
   const show_vote = () =>{
   copy[selected] +=1
   setVote(copy)
  }

   return(
<div>
  <div>{anecdotes[selected]}</div>
  <p>Has {vote[selected]} votes</p>
  <div style={{ display: 'flex', gap: '10px' }}>
<Vote vote={show_vote}/>
<Button click={show_data}/>
</div>
</div>
  )
}
export default App
*/
/* 1.14*: anecdotes step 3 */
const Button =(props)=> {
  return(
    <div>
      <button onClick={props.click}>Next anecdotes</button>

    </div>
  )
}
const Vote =(props)=> {
  return(
    <div>
      <button onClick={props.vote}>Vote </button>

    </div>
  )
}
const App =() =>
{
   const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
  const [selected,setSelected] = useState(0)
  const [vote, setVote] = useState([0,0,0,0,0,0,0,0])
  const copy = [...vote]
  const show_data = () =>{
const nextNumber = Math.floor(Math.random() * anecdotes.length)
  
  // 2. State mein sirf NUMBER save karein
  setSelected(nextNumber)
  }
   const show_vote = () =>{
   copy[selected] +=1
   setVote(copy)
  }
  let score = 0
  let line = 0
  for(let i=0; i < vote.length; i++){
    if (vote[i]> score)
    {
      score = vote[i]
      line= i
    }
  }

   return(
<div>
  <div>
  <p><h2><b>Anecdot of the day</b></h2></p>
    {anecdotes[selected]}</div>
  <p>Has {vote[selected]} votes</p>
  <div style={{ display: 'flex', gap: '10px' }}>
<Vote vote={show_vote}/>
<Button click={show_data}/> 
</div>
<p><h2><b>Anecdot with most votes</b></h2></p>
<p>{anecdotes[line]}</p>
<p>has {score} vote </p>
</div>
  )
}
export default App

