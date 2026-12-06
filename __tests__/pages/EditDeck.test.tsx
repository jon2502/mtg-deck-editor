import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Page from '../../app/(root)/Decks/Edit/[id]/page'
import { Decksetting } from '@/context/deck_context'
import {useParams} from 'next/navigation';

jest.mock('next/navigation');
(useParams as jest.Mock).mockReturnValue({ id: 'testid' });

const mockDeck = {
  "_id": "testid",
  "name": "modern dragons",
  "format": "modern",
  "colors": {
    "W": 0,
    "U": 0,
    "B": 0,
    "G": 0,
    "R": 0,
    "C": 0
  },
  "legality": false,
  "updatedAt": "2026-12-05T06:45:55.643Z",
  "deck": [
    {
      "categoryName": "Main Deck",
      "cards": [
        {
          "count": 4,
          "set": "puma",
          "collector_number": "U14",
          "art": "https://cards.scryfall.io/normal/front/5/5/55f132a1-5c06-45a4-b4a8-fa6b03ffa9f5.jpg?1783933747",
          "oracleid": "3d783beb-9ca6-4681-9276-fc3ad13b993f"
        },
        {
          "count": 2,
          "set": "sld",
          "collector_number": "1972",
          "art": "https://cards.scryfall.io/normal/front/4/3/434a3cb4-7226-4909-a8cc-ccc7783ab572.jpg?1783907461"
        }
      ]
    },
    {
      "categoryName": "Card Advantage",
      "cards": [
        {
          "count": 4,
          "set": "j22",
          "collector_number": "84",
          "art": "https://cards.scryfall.io/normal/front/5/c/5c3b2cb7-06a3-4c2e-9684-480b0e4c005f.jpg?1783919160",
          "oracleid": "1cb0610b-a731-42c2-b93f-0a29f63cebf4"
        }
      ],
      "parentId": "Main Deck"
    },
    {
      "categoryName": "Sideboard",
      "cards": [
        {
          "count": 4,
          "set": "mid",
          "collector_number": "358",
          "art": "https://cards.scryfall.io/normal/front/b/4/b41e193f-fb9b-4b26-89b6-856b1710a19d.jpg?1783925503",
          "oracleid": "7493d78c-26c4-402e-bec5-6449773d0344"
        }
      ]
    },
    {
      "categoryName": "Maybeboard",
      "cards": [
        {
          "count": 4,
          "set": "fdc",
          "collector_number": "152",
          "art": "https://cards.scryfall.io/normal/front/a/5/a59f9425-6426-4a35-9eed-eaa59c0622a0.jpg?1789753084",
          "oracleid": "faf81ae0-0b35-45ef-a50d-6cecf0c0eeeb"
        }
      ]
    }
  ],
  "Token": [],
  "__v": 0
}

describe('Edit deck page', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockDeck
    })
  });
  
  it('renders page', async () => {
    
    render(
    <Decksetting>
      <Page />
    </Decksetting>
    );
  })
})