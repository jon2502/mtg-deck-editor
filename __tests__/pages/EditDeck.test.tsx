import '@testing-library/jest-dom'
import { render, screen, waitFor, within} from '@testing-library/react'
import Page from '../../app/(root)/Decks/Edit/[id]/page'

import { Decksetting } from '@/context/deck_context'
import { Overlaysetting } from '@/context/overlay_context'

import { searchCard } from '@/services/scryfall/GETCard';
import {useParams} from 'next/navigation';

import mockDeckresponse from '@/__tests__/data/mockgetdeck.json'
import mockavailablemoderncards from '@/__tests__/data/mockavailablemoderncards.json'

jest.mock('next/navigation');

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
    throw new Error(`Unexpected card: ${set}/${collector_number}`);
  }),
}));


describe('Edit deck page', () => {
  beforeEach(() => {
      jest.clearAllMocks();
  });
  
  it('renders page', async () => {
    (useParams as jest.Mock).mockReturnValue({ id: 'testid' });
    global.fetch = jest.fn().mockImplementation(async (url) => {
      if (url.includes('localhost:3500/Deck/')) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: async () => mockDeckresponse
        });
      }
      if (url.includes('api.scryfall.com/cards/search')) {
        return Promise.resolve({
          ok: true,
          status: 200,
          json: async () => mockavailablemoderncards
        });
      }
        throw new Error(`Unexpected fetch URL: ${url}`);
    })

    render(
      <Overlaysetting>
      <Decksetting>
        
        <Page />
      </Decksetting>
      </Overlaysetting>
    );

  await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2)
  })

  await waitFor(() => {
    expect(searchCard).toHaveBeenCalledTimes(5);
  });
  
    await waitFor(() => {
      expect(screen.getByText('modern dragons')).toBeInTheDocument();
      const pagination = screen.getByTestId('pagination');

      expect(
        within(pagination).getByRole('button', { name: '1' })
      ).toBeInTheDocument();
      expect(
        within(pagination).getByRole('button', { name: '10' })
      ).toBeInTheDocument();
    })
  })

  it("no deck found", async () => {
    (useParams as jest.Mock).mockReturnValue({ id: 'falseID' });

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

    render(
      <Overlaysetting>
      <Decksetting>
        <Page />
      </Decksetting>
      </Overlaysetting>
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled()
    })
    await waitFor(() => {
      expect(screen.getByText('404 Deck not found')).toBeInTheDocument();
      expect(screen.getByText('No deck exists with ID: falseID')).toBeInTheDocument();

    });
  })
  

})