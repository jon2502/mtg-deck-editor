import '@testing-library/jest-dom'
import { searchCard } from '@/services/scryfall/GETCard'

import SingleFacedCard from '@/__tests__/data/mocksinglefacedcard.json'

const SingleFacedCardResult = {
    art:"https://cards.scryfall.io/normal/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.jpg?1794579785",
    oracleid: "2ffc69c3-04bf-4f28-8739-fffd13350300"
}

import DoubleFacedCard from '@/__tests__/data/mockdoublefacedcard.json'

const DoubleFacedCardResult = {
    art: "https://cards.scryfall.io/normal/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
    oracleid: "df34a6ad-ae1c-4470-8c9e-49815bba1973" 
}

import SplitCard from '@/__tests__/data/mocksplitcard.json'

const SplitCardResult = {
    art: 	"https://cards.scryfall.io/normal/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.jpg?1783903594",
    oracleid: "44443716-8356-40cd-a879-35264b29108c" 
}

import ReversibleCard from '@/__tests__/data/mockreversiblecard.json'

const ReversibleCardResult = {
    art: "https://cards.scryfall.io/normal/front/4/3/434a3cb4-7226-4909-a8cc-ccc7783ab572.jpg?1783907461",
    oracleid: "5ff89859-ddfd-48e5-8423-57b3956173ac"
}

describe('Get specific card', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('test getting singled faced card', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => SingleFacedCard
        })

        const result = await searchCard("nau", "341")
        expect(result).toEqual(SingleFacedCardResult);
    })

    it('test getting doubled faced card', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => DoubleFacedCard
        })

        const result = await searchCard("xln", "235")
        expect(result).toEqual(DoubleFacedCardResult);
    })

    it('test getting split card', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => SplitCard
        })

        const result = await searchCard("sos", "329")
        expect(result).toEqual(SplitCardResult);
    })

    it('test getting reversible card', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => ReversibleCard
        })

        const result = await searchCard("sld", "1972")
        expect(result).toEqual(ReversibleCardResult);
    })
})

describe('Error handling testing', () => {
    it('card not found', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            "object": "error",
            "code": "not_found",
            "status": 404,
            "details": "No card found with the given ID or set code and collector number."
        })

        try {
            await searchCard("sos", "3291");
            fail("Expected searchCard to throw an error");
        } catch (error) {
        expect((error as Error).message)
            .toBe("Scryfall search failed: 404");
    }    })
})