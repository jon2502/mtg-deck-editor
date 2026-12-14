
import '@testing-library/jest-dom'
import { renderHook, act } from '@testing-library/react'
import { Decksetting, DeckContext } from "@/context/deck_context"

import { useContext } from 'react'

import { searchCard } from '../../services/scryfall/GETCard';

import mockdecklists from '@/__tests__/data/mocklistofdecks.json'
import mockDeckresponse from '@/__tests__/data/mockgetdeck.json'
import mockDeck from '@/__tests__/data/mockdeck.json'
//import mockAddedToDeck from '@/__tests__/data/mockresultaddtodeck.json'

const mockAddedToDeck = {
    ...mockDeck,
    deck: mockDeck.deck.map((category, index) =>
        index === 3
         ? {
          ...category,
          cards: [
            ...category.cards,
            {
              count: 4,
              set: "m19",
              collector_number: "88",
              art: "https://cards.scryfall.io/normal/front/0/8/08a0de62-6e9f-4ee9-9d8d-ee6f6a115307.jpg?1783934576",
              oracleid: "51926430-b98a-424d-9347-c36938132825",
            }
          ],
        }
      : category
    )
}

const mockAddedToDeckexisting = {
    ...mockDeck,
    deck: mockDeck.deck.map((category, index) => ({
        ...category,
        cards:category.cards.map((card)=>
        card.set === "sld" && card.collector_number === "1972"
        ? {...card, 
            count: card.count + 2 }
        : card
        )
    }))
}

const mockAddCategory = {
    ...mockDeck,
    deck: [...mockDeck.deck.toSpliced(3, 0, {
            categoryName: "card advantage",
            cards: [],
            parentId: "Sideboard",
        })]
    }

const mockDeleteCategory = {
    ...mockDeck,
    deck: mockDeck.deck.map((category, index) => 
        index === 0
            ? {
                ...category,
                cards: [...category.cards,
                {
                    count: 4,
                    set: "j22",
                    collector_number: "84",
                    art: "https://cards.scryfall.io/normal/front/5/c/5c3b2cb7-06a3-4c2e-9684-480b0e4c005f.jpg?1783919160",
                    oracleid: "1cb0610b-a731-42c2-b93f-0a29f63cebf4"
                }]}
            : category
    ).filter((category, index) => index !== 1)
}

const mockMoveUpdateCard = {
    ...mockDeck,
    deck: mockDeck.deck.map((category, index) => 
        index === 2
        ? {
            ...category,
            cards: [...category.cards,
            {
              count: 4,
              set: "sld",
              collector_number: "1269",
              art: "https://cards.scryfall.io/normal/front/e/1/e169b04a-d799-4693-999e-114dd085b378.jpg?1783916631",
              oracleid: "51926430-b98a-424d-9347-c36938132825",
            }]}
        : {
            ...category,
            cards: category.cards.filter((card)=>  !(
                            card.set === "sld" &&
                            card.collector_number === "1972"
                        ))
        }
)}

const mockUpdateCard = {
...mockDeck,
deck: mockDeck.deck.map((category, index) => ({
    ...category,
    cards:category.cards.map((card)=>
        card.set === "sld" && card.collector_number === "1972"
        ? {
            ...card,
            count: 4,
            collector_number: "1269",
            art: "https://cards.scryfall.io/normal/front/e/1/e169b04a-d799-4693-999e-114dd085b378.jpg?1783916631",
            oracleid: "51926430-b98a-424d-9347-c36938132825",
        }
        : card
    )
}))}

const mockDeleteCard = {
...mockDeck,
deck: mockDeck.deck.map((category, index) => ({

        ...category,
        cards: category.cards.filter((card)=>  !(
                        card.set === "sld" &&
                        card.collector_number === "1972"
                    ))
    
}))}

jest.mock('../../services/scryfall/GETCard', () => ({
    searchCard: jest.fn(  async (set, collector_number) => {
    if (set === 'puma' && collector_number === 'U14')
    return {          
        art: "https://cards.scryfall.io/normal/front/5/5/55f132a1-5c06-45a4-b4a8-fa6b03ffa9f5.jpg?1783933747",
        oracleid: "3d783beb-9ca6-4681-9276-fc3ad13b993f"
    };

    if (set === 'sld' && collector_number === '1972')
        return {
        art: "https://cards.scryfall.io/normal/front/4/3/434a3cb4-7226-4909-a8cc-ccc7783ab572.jpg?1783907461",
        oracleid: "5ff89859-ddfd-48e5-8423-57b3956173ac"
        };

    if (set === "sld" && collector_number === "1269")
        return {
            art: "https://cards.scryfall.io/normal/front/e/1/e169b04a-d799-4693-999e-114dd085b378.jpg?1783916631",
            oracleid: "51926430-b98a-424d-9347-c36938132825",
        };

    if (set === 'j22' && collector_number === '84')
        return {          
        art: "https://cards.scryfall.io/normal/front/5/c/5c3b2cb7-06a3-4c2e-9684-480b0e4c005f.jpg?1783919160",
        oracleid: "1cb0610b-a731-42c2-b93f-0a29f63cebf4"
        };

    if (set === 'mid' && collector_number === '358')
        return {          
        art: "https://cards.scryfall.io/normal/front/b/4/b41e193f-fb9b-4b26-89b6-856b1710a19d.jpg?1783925503",
        oracleid: "7493d78c-26c4-402e-bec5-6449773d0344"
        };

    if (set === 'fdc' && collector_number === '152')
        return {          
        art: "https://cards.scryfall.io/normal/front/a/5/a59f9425-6426-4a35-9eed-eaa59c0622a0.jpg?1789753084",
        oracleid: "faf81ae0-0b35-45ef-a50d-6cecf0c0eeeb"
    };
    if (set === 'm19' && collector_number === '88')
        return {          
        art: "https://cards.scryfall.io/normal/front/0/8/08a0de62-6e9f-4ee9-9d8d-ee6f6a115307.jpg?1783934576",
        oracleid: "51926430-b98a-424d-9347-c36938132825"
    };
    throw new Error(`Unexpected card: ${set}/${collector_number}`);
    }),
}));

const useDeck = () => useContext(DeckContext)



describe('Deck Context', () => {
    
    let wrapper

    beforeEach(() => {
        jest.clearAllMocks();
        wrapper = ({ children }) => (
            <Decksetting>{children}</Decksetting>
        )
    })

    test('should execute all default context functions', () => {
    const { result } = renderHook(() => useDeck());

    result.current.importDecks();
    result.current.importDeck("test");
    result.current.resetDeck();
    result.current.addCategory("Test", "123");
    result.current.deleteCategory(0);
    result.current.addCard(1, 0, "sld", "1972");
    result.current.updateCard(1, 0, 0, "sld", "sld", "1972", "1269");
    result.current.removeCard(0, "sld", "1972");
});

    test('should have an empty initial deck list', () => {
        const { result } = renderHook(() => useDeck(), { wrapper })
        
        expect(result.current.deckinfo).toEqual({
            name: "",
            format: "",
            color: "",
            _id: "",
            deck: [],
            isloading: true
        })
        expect(result.current.decklist).toEqual([])
    })

    test('importdeck list should be mock data', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => mockdecklists
        })
        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDecks()
        })

        expect(result.current.decklist).toEqual(mockdecklists)
    })

    test('importdeck should be mock data', async () => {        
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockDeckresponse
        })
        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('testid')
        })

        expect(result.current.deckinfo).toEqual(mockDeck)
    })

    test('importdeck found no deck should set isloading to false', async () => {        
        global.fetch = jest.fn().mockResolvedValue({
            ok: false,
            status: 404,
            json: async () => ({
                error: true,
                type: 404,
                message: 'Deck not found',
                details: `No deck exists with ID: falseID`
            })
        })
        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('falseid')
        })

        expect(result.current.deckinfo).toEqual(({
            name: "",
            format: "",
            color: "",
            _id: "",
            deck: [],
            isloading: false
        }))
    })

    test('import then add to deck', async () => {        
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockDeckresponse
        })
        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('testid')
        })


        await act(async() => {
            result.current.addCard(4, 3, 'm19', '88')
        })

        expect(result.current.deckinfo).toEqual(mockAddedToDeck)
    })

    test('increase amount of existing card', async () => {        
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockDeckresponse
        })
        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('testid')
        })

        expect(
        result.current.deckinfo.deck[0].cards
        .find(card => card.set === 'sld' && card.collector_number === '1972')
        ?.count
        ).toBe(2)
        
        await act(async () => {
            result.current.addCard(2, 0, 'sld', '1972')
        })

        expect(result.current.deckinfo).toEqual(mockAddedToDeckexisting)
    })

    test('add category to deck', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockDeckresponse
        })

        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('testid')
        })

        await act(async () => {
            result.current.addCategory("card advantage","Sideboard")
        })
        expect(result.current.deckinfo).toEqual(mockAddCategory)
    })

    test('delete category from deck', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockDeckresponse
        })

        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('testid')
        })

        await act(async () => {
            result.current.deleteCategory(1)
        })
        expect(result.current.deckinfo).toEqual(mockDeleteCategory)
    })

    test('update card categoty, state and amount', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockDeckresponse
        })

        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('testid')
        })

        await act(async () => {
            result.current.updateCard(4,2,0,"sld","sld","1972","1269")
        })

        expect(result.current.deckinfo).toEqual(mockMoveUpdateCard)
    })

    test('update card categoty, state and amount', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockDeckresponse
        })

        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('testid')
        })

        await act(async () => {
            result.current.updateCard(4,0,0,"sld","sld","1972","1269")
        })

        expect(result.current.deckinfo).toEqual(mockUpdateCard)
    })

    test('remove card', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => mockDeckresponse
        })

        const { result } = renderHook(() => useDeck(), { wrapper })
        
        await act(async() => {
            result.current.importDeck('testid')
        })

        await act(async () => {
            result.current.removeCard(0, "sld", "1972")
        })

        expect(result.current.deckinfo).toEqual(mockDeleteCard)
    })

})
