import '@testing-library/jest-dom'
import { searchCards } from '@/services/scryfall/GETAllCards'

import mockfirstavailablecardspage from '@/__tests__/data/mockfirstavailablecardspage.json'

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

})