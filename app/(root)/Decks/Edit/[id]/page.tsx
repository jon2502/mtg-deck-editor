"use client"
import Image from 'next/image'
import AllCards from '@/components/Datacomponents/AllCards'
import { useOverlayContext } from '@/context/overlay_context'
import { useDeckContext } from '@/context/deck_context'
import { useParams } from 'next/navigation'
import Deck from '@/components/Datacomponents/Deck'
import { useState, useEffect, useRef } from 'react'
import { searchCards } from '@/services/scryfall/GETAllCards'
import {ApiError} from "@/global"

const page =  () => {
  const {toggleOverlaySettings} = useOverlayContext()
  const {deckinfo, importDeck, resetDeck} = useDeckContext()

  const [page, setPage] = useState(1)
  const [totalpages, setTotalpages] = useState(0)
  const [btnamount, setBtnamount] = useState(10)
  const [btnarray, setBtnarray] = useState<number[]>([])

  const [name, setName] = useState('')
  const [format, setFormat] = useState('')
  const [color, setColor] = useState('')
  const [colorSearchParams, setColorSearchParams] = useState('=')
  const [cardTypes, setCardTypes] = useState<string[]>([])
  

  
  const [cards, setCards] = useState([])

  const [saved, setSaved]= useState(false)
  const [error, setError] = useState<ApiError | undefined>(undefined)

  const params = useParams<{ id: string}>()
  
  useEffect(() =>{
    const fetchDeck = async () => {
        const response = await importDeck(params.id)
        if (response !== undefined) {
            setError(response)
        }
    }
    fetchDeck()
  },[])

  useEffect(()=>{
    if(deckinfo.isloading==true){return}
    setFormat(deckinfo.format)
  },[deckinfo])

  useEffect(()=>{
    if(deckinfo.isloading==true){return}
    fetchCards()
    setPage(1)
  },[format, color])

  useEffect(()=>{
    if(deckinfo.isloading==true){return}
    fetchCards()
    setPage(1)
  },[colorSearchParams])

  useEffect(()=>{
    if(deckinfo.isloading==true){return}
    const handleName = setTimeout(() => {
      fetchCards()
      setPage(1)
    }, 500)
    return () => {
      clearTimeout(handleName)
    }
  },[name])

  useEffect(()=>{
    if(deckinfo.isloading==true){return}
    generateBtns()
  },[page, totalpages, btnamount])

  useEffect(()=>{
    if(deckinfo.isloading==true){return}
    fetchNewPage()
  },[page])

  useEffect(() =>{
    return () => {
      resetDeck()
    }
  },[])

  async function fetchCards() {
    const res = await searchCards({ name, format, color, colorSearchParams, page })
      if(res.data.length > 0){
      var val = Math.ceil(res.total_cards/ 175)
      setTotalpages(val)
      if(val < 10){
        setBtnamount(val)
      }else{
        setBtnamount(10)
      }
    }
    setCards(res.data);
  }

  async function fetchNewPage() {
    const res = await searchCards({ name, format, color, colorSearchParams, page })
    setCards(res.data)
  }


    function generateBtns(){
    var half = Math.round(btnamount / 2)
    if(page + half >= totalpages){
      var end = totalpages
    } else if (page > half) {
      var end = page + half
    } else {
      var end = btnamount
    }
    var from = end - btnamount

    var values :number[] = []
    for (var i = from; i < end; i++) {
      values.push(i+1);
    }
    setBtnarray(values) 
  }

  async function save() {
    fetch("http://localhost:3500/Save",{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(deckinfo)
    })
  }

  async function UpdateColors(val:string){
    var newcolor 
    if(val == "C"){
      setColor(val)
    } else {

      if(color.includes(val)){
        newcolor = color.replace(val,"")
        newcolor = newcolor.replace("C","")
      }else{
        newcolor = color+val
        newcolor = newcolor.replace("C","")
      }
        setColor(newcolor)
    }
    
  }

  /* working in progess save checker
  if(!saved){
        toggleOverlaySettings("save")
        return
      }
  function checkSavedStatus(saved:boolean) {

  }
  */

  const Checkbox = ( art:string, name:string, val:string) => {
    return  <div className='flex gap-1'>
      <input type="checkbox" name={name} id={name} value={val}  checked={color.includes(val)} onChange={(e) => UpdateColors(e.target.value)}/>
      <label htmlFor={name} className='flex'>
      <Image
          src={art}
          alt={val}
          width={25}
          height={25}
          unoptimized
      />
      {name}
      </label>
    </div>
  }
  
  if(deckinfo.isloading === true){
    return (
        <section>
            <h1>Loading deck...</h1>
        </section>
    )
  }

  if(error === undefined){
  return (
    <section>
      <section className='flex justify-center items-center gap-[2.5%]'>
        <div className='w-[45%] h-auto pr-3 pb-2.5'>
            <div className='mb-3' data-testid="pagination">
              <button className="navBtn bg-blue-900 mr-1" disabled={page == 1} onClick={() => setPage(1)}>{"<<"}</button>
              <button className="navBtn bg-blue-900 mx-1"  disabled={page == 1} onClick={() => setPage(page - 1)}>{"<"}</button>
              {btnarray.map((num)=>(
                <button key={num}
                className={`navBtn mx-1 ${num == page ? 'bg-amber-900' : 'bg-blue-900'}`}
                id={(num).toString()}
                onClick={() => setPage(num)}>
                  {num}</button>
              ))}
              <button className="navBtn bg-blue-900 mx-1" disabled={page === totalpages}  onClick={() => setPage(page + 1)}>{">"}</button>
              <button className="navBtn bg-blue-900 ml-1" disabled={page == totalpages} onClick={() => setPage(totalpages)}>{">>"}</button>
            </div>
            <div className='my-2.5'>
              <input
                  type="text"
                  placeholder="Search for cards by name"
                  value={name}
                  onChange={(e) => 
                    setName(e.target.value)
                  }
              />
            </div>
            <div id="colors" className='flex gap-2'>
              {Checkbox('https://svgs.scryfall.io/card-symbols/W.svg', 'white', 'W')}
              {Checkbox('https://svgs.scryfall.io/card-symbols/U.svg', 'blue', 'U')}
              {Checkbox('https://svgs.scryfall.io/card-symbols/B.svg', 'black', 'B')}
              {Checkbox('https://svgs.scryfall.io/card-symbols/R.svg', 'red','R')}
              {Checkbox('https://svgs.scryfall.io/card-symbols/G.svg', 'green', 'G')}
              {Checkbox('https://svgs.scryfall.io/card-symbols/C.svg', 'colorless', 'C')}
              <select onChange={(e) => setColorSearchParams(e.target.value)}>
                  <option value="=">Exactly these colors</option>
                  <option value=">=">Including these colors</option>
                  <option value="<=">At most these colors</option>
              </select>
            </div>
        </div>
        <div className='w-[45%] h-auto pr-3'>
          <h1>{deckinfo.name}</h1>
        </div>
      </section>
      <section className='flex justify-center items-center gap-[2.5%]'>
        <div className='w-[45%] h-[75vh] overflow-auto overflow-x-hidden pr-3'>
            <AllCards cards={cards}/>
        </div>
        <div className='w-[45%] h-[75vh] overflow-auto overflow-x-hidden pr-3'>
            <Deck/>
        </div>
      </section>
      <section>
        <button onClick={save}>Save</button>
      </section>
    </section>
  )} else {
    return(
      <section>
        <h1>{error.type} {error.message}</h1>
        <h3>{error.details}</h3>
      </section>
    )
  }
}

export default page