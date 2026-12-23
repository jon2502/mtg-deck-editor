import '@testing-library/jest-dom'
import { searchCards } from '@/services/scryfall/GETAllCards'

import mockfirstavailablecardspage from '@/__tests__/data/mockfirstavailablecardspage.json'
import mocksearchwithparams from '@/__tests__/data/mocksearchwithparams.json'


describe('Get all printings of a specific card', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('no param values', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => mockfirstavailablecardspage
        })
        const result = await searchCards({})
        expect(result).toEqual(mockfirstavailablecardspage);
    })

    it('no params other than pages', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => mockfirstavailablecardspage
        })
        const result = await searchCards({page:1})
        expect(result).toEqual(mockfirstavailablecardspage);
    })

    it('parameters added', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => mocksearchwithparams
        })
        const result = await searchCards({name:"dragon", format:"vintage", color:"=<BR", page:1})
        expect(result).toEqual(mocksearchwithparams);
    })

    it('parameters added and format is commander', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => mocksearchwithparams
        })
        const result = await searchCards({name:"dragon", format:"commander", color:"=<BR", page:1})
        expect(result).toEqual(mocksearchwithparams);
    })

})

describe('Error handling testing', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('it returns an empty array when no cards are found', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: false,
            status: 404,
            json: async () => ({
                "object": "error",
                "code": "not_found",
                "status": 404,
                 "details": "Your query didn’t match any cards. Adjust your search terms or refer to the syntax guide at https://scryfall.com/docs/reference"
            })})

        const result = await searchCards({name:"nocardfound"})
        expect(result).toEqual({data:[], total_cards: 0});
    })

    it('throws an error when the API request fails', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: false,
            status: 500,
        });
       await expect(searchCards({})).rejects.toThrow("Scryfall search failed: 500");


    })
})