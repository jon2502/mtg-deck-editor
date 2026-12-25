"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react'
import { useOverlayContext } from '@/context/overlay_context'
import { useDeckContext } from "@/context/deck_context"

const page = () => {
  const {toggleOverlaySettings} = useOverlayContext()
  const {decklist, importDecks}= useDeckContext()

  useEffect(() =>{
    importDecks()
  },[])
  
  return (
    <section data-testid="deck-list">
      {decklist.map((deck: {name:string, format:string, color:string, _id:string}) =>(
        <div key={deck._id} className='m-[1%]'>
          <h1>{deck.name}</h1>
          <p>{deck.format}</p>
          <p>{deck.color}</p>
          <button>
            <Link href={`/Decks/Edit/${deck._id}`}>
              <span>Edit</span>
            </Link>
          </button>
          <button data-testid={`delete-deck-${deck._id}`} onClick={()=>toggleOverlaySettings("delete", {deckid:deck._id})}>
            <span>
              Delete
            </span>
          </button>
        </div>
      ))}
    </section>
  )
}

export default page