'use client'
import { createContext, useContext, useState } from 'react'
import {DeckListItem, DeckInfo, Category, ApiError} from "@/global"
import {searchCard} from "@/services/scryfall/GETCard"


interface DeckContextType {
    decklist: DeckListItem[];
    deckinfo: DeckInfo;
    importDecks: () => void;
    importDeck: (id:string)  => Promise<ApiError | string>;
    deleteDeck: (id:string) => void;
    resetDeck: () => void;
    addCategory:(categoryName: string, parentId: string) => void;
    deleteCategory: (index:number) => void;
    addCard: (count:number, categoryIndex:number, set:string, collectorNumber:string) => void;
    updateCard: (
        count:number,
        selectedcategory:number,
        orginalcategory:number,
        set:string,
        selectedset:string,
        collectorNumber:string,
        selectedsetcollectorNumber:string, 
        ) => void
    removeCard:(categoryIndex:number, set:string, collectorNumber:string) => void
}

const deafultDeckContextType: DeckContextType = {
    decklist: [],
    deckinfo: {
        name: "",
        format: "",
        color: "",
        _id: "",
        deck: [],
        isloading: true
    },
    importDecks:() => {},
    importDeck: async () => "",
    deleteDeck: () => {},
    resetDeck:() => {},
    addCategory:() => {},
    deleteCategory:() => {},
    addCard:() => {},
    updateCard:() => {},
    removeCard:() => {}
}

export const DeckContext = createContext<DeckContextType>(deafultDeckContextType);

export const Decksetting = ({children}: {children: React.ReactNode}) => {
    const [deckinfo, setDeckinfo] = useState<DeckInfo>(deafultDeckContextType.deckinfo)
    const [decklist, setDecks] = useState<DeckListItem[]>([])
    const [saved, SetSaved]= useState(true)

    // for removing cards
    function removefunction(category:Category, set:string, collectorNumber:string) {
        return {
        ...category,
        cards:[...category.cards.filter((card)=> `${card.set}${card.collector_number}` !== `${set}${collectorNumber}`)]
        }
    }

    // for adding or updating cards
    function addfunction (category:Category, card:{count:number,set:string,collector_number:string, art:string, oracleid:string}) {
        let exists = category.cards.some((cardInDeck)=>
            card.set == cardInDeck.set && card.collector_number == cardInDeck.collector_number
        )

       if (exists) {
        return {
            ...category,
            cards: category.cards.map(cardInDeck => {
                if (
                    card.set === cardInDeck.set &&
                    card.collector_number === cardInDeck.collector_number
                ) {
                    return {
                        ...cardInDeck,
                        count: cardInDeck.count + card.count
                    }
                }

                return cardInDeck
            })
        }
    }

    return {
        ...category,
        cards: [...category.cards, card]
    }
    }

    //generate card settings
    async function generatecard (count:number,set:string,collector_number:string){
        var newData = await searchCard(set, collector_number)
        return {
            count: count,
            set: set,
            collector_number: collector_number,
            art: newData.art,
            oracleid: newData.oracleid
        }
    }

    //imports all decks
    async function importDecks() {
        const response = await fetch (`http://localhost:3500/Decks`)
        const decks = await response.json()
        setDecks(decks)
    }

    async function deleteDeck(id:string) {
        const res = await fetch(`http://localhost:3500/Delete/${id}`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        })

        if (!res.ok) {
            throw new Error("Failed to delete deck");
        }

        setDecks(currentDecklist => (
            currentDecklist.filter(deck => deck._id !== id))
        );


    }

    //imports a single deck
    async function importDeck(id: string): Promise<ApiError | string> {
        //fetch deck
        try{
            const response = await fetch (`http://localhost:3500/Deck/${id}`)
            if (!response.ok) {
                const error = await response.json();
                throw error;
            }
            const deck = await response.json()
            //wait for all categories to be done
            const deckExtraInfo = await Promise.all(
                // loop through each category in the deck
                deck.deck.map(async(category:{cards:[{set:string, collector_number:string}]})=>({
                    // create a copy of categories
                    ...category,
                    // wait for all cards to be done
                    cards: await Promise.all(
                    // loop through each card in the category
                    category.cards.map(async(card)=>{
                        // fetch the full card data from Scryfall using set and collector number
                        var newData = await searchCard(card.set, card.collector_number)
                        // merge the database card with the Scryfall card data into one object
                        return {...card, ...newData}
                    }))
                }))
            )
            // set the deck state once with all the additional data
            setDeckinfo({...deck, deck:deckExtraInfo})
            return deck.format
        } catch(error)  {
            setDeckinfo(prev => ({
            ...prev,
                isloading: false
            }));
            return error as ApiError
        }
    }

    async function resetDeck() {
        setDeckinfo(deafultDeckContextType.deckinfo)
    }


    // Add new sub category to a main category
    async function addCategory(newcategoryName: string, parentId: string) {
        const calIndex = deckinfo.deck.findLastIndex(
            category => category.categoryName === parentId || category.parentId == parentId
        ) + 1

        const newcategory = {
            categoryName: newcategoryName,
            cards: [],
            parentId: parentId,
        }

        setDeckinfo(
            currentdeck => ({
                // create a copy of the current deck info
                ...currentdeck,
                /*create a new deck array with all the old content in it pluss the new one,
                this will then replace the old array and the content will re render*/
                deck: [...currentdeck.deck.toSpliced(calIndex, 0, newcategory)]
            })
        )
    }

    /*async function moveCategory() {
        return null
    }*/

    // delete a sub category and move its content to its parent main category
    async function deleteCategory(index:number) {
        const categoryContent = deckinfo.deck[index].cards
        const categoryName = deckinfo.deck[index].categoryName
        const parent = deckinfo.deck[index].parentId
        //Find the parent category
        const parentContent = deckinfo.deck.find((category)=> category.categoryName === parent && category.parentId == null)

        if(parentContent){
            // filter out the selected gategory
            const FilterdDeck = deckinfo.deck.filter((category)=> category.parentId == null || category.categoryName !== categoryName)
            
            const UpdatedDeck = FilterdDeck.map(category => {
                if (category.categoryName === parent && category.parentId == null) {
                    return categoryContent.reduce((selectedcategory, card) => addfunction(selectedcategory,card),category)
                }
                return category
            });
            
            setDeckinfo(
                currentdeck => ({
                    ...currentdeck,
                     deck: UpdatedDeck
                })
            )
        }
    }

    async function addCard(count:number, categoryIndex:number, set:string, collectorNumber:string){
    
        const addedCard = await generatecard(count, set, collectorNumber)
        setDeckinfo(
            currentdeck => ({
                ...currentdeck,
                deck: currentdeck.deck.map((category, index)=>
                    index == categoryIndex
                    //if true set up and object for the category with the cards inside
                    ? addfunction(category, addedCard)
                    //else keep the cards of the category unchanged 
                    : category
                )
            })
        )
    }

    async function updateCard(
        count:number,
        selectedcategory:number,
        orginalcategory:number,
        set:string,
        selectedset:string,
        collectorNumber:string,
        selectedsetcollectorNumber:string
        ){

        const updatedCardInfo = await generatecard(count, selectedset, selectedsetcollectorNumber)

        setDeckinfo(
            currentdeck => ({
                ...currentdeck,
                deck: currentdeck.deck.map((category, index)=>
                    index == selectedcategory && selectedcategory != orginalcategory
                    ? addfunction(category, updatedCardInfo)
                    : index == orginalcategory && selectedcategory != orginalcategory
                    ? removefunction(category, set, collectorNumber)
                    :{
                        ...category,
                        cards: category.cards.map((card)=>
                            card.set == set && card.collector_number == collectorNumber
                            ? updatedCardInfo
                            : card
                        )})
                    }
                )
            )
    }

    async function removeCard(categoryIndex:number, set:string, collectorNumber:string){
        setDeckinfo(
            currentdeck => ({
                ...currentdeck,
                deck: currentdeck.deck.map((category, index)=>
                    index == categoryIndex
                    //if true set up and object for the category with the cards inside
                    ? removefunction(category, set, collectorNumber)
                    //else keep the cards of the category unchanged 
                    : category
                )
            })
        )
    }

    return (
        <DeckContext.Provider value={{deckinfo, decklist, importDecks, deleteDeck, importDeck, resetDeck, addCategory, deleteCategory, addCard, updateCard, removeCard}}>
            {children}
        </DeckContext.Provider>
    )
}
export const useDeckContext = () => useContext(DeckContext)