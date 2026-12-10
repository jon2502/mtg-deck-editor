import '@testing-library/jest-dom'

import { searchPrintings } from '@/services/scryfall/GETAllPrintings'

import mockallprintings from '@/__tests__/data/mockallprintings.json'

describe('Get all printings of a specific card', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('succses', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => mockallprintings
        })

        const result = await searchPrintings("2ffc69c3-04bf-4f28-8739-fffd13350300")
        expect(result).toEqual(mockallprintings);
    })

        it('invallid indput', async () => {
            global.fetch = jest.fn().mockResolvedValue({
                "object":"error",
                "code":"bad_request",
                "status":400,
                "warnings":[
                    "Invalid expression “oracleid:2ffc69c3-0…” was ignored. You must provide a valid v4 UUID."
                ],
                "details":"All of your terms were ignored."})
    
            try {
                await searchPrintings("2ffc69c3-04bf-4f28-8739-fffd133503001");
                fail("Expected searchCard to throw an error");
            } catch (error) {
                expect((error as Error).message)
                .toBe("Scryfall search failed: 400");
        }})

        it('invallid indput', async () => {
            global.fetch = jest.fn().mockResolvedValue({
                "object": "error",
                "code": "not_found",
                "status": 404,
                "details": "Your query didn’t match any cards. Adjust your search terms or refer to the syntax guide at https://scryfall.com/docs/reference"
            })
    
            try {
                await searchPrintings("2ffc69c3-04bf-4f28-8739-fffd13359999");
                fail("Expected searchCard to throw an error");
            } catch (error) {
                expect((error as Error).message)
                .toBe("Scryfall search failed: 404");
        }})
        
        
})