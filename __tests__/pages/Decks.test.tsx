import '@testing-library/jest-dom'
import { render, screen, waitFor } from '@testing-library/react'
import Page from '@/app/(root)/Decks/page'
import { Decksetting } from "@/context/deck_context"
//    importDecks: jest.fn()

const mockdecklists = [
  {
    "_id": "1",
    "name": "test",
    "format": "standard"
  },
  {
    "_id": "2",
    "name": "commanderdeck",
    "format": "commander"
  }
]



describe('decklist', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockdecklists
    })
  });

  it('renders a list of deck from database', async () => {
    render( 
      <Decksetting>
        <Page />
      </Decksetting>

    );
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(await screen.findByText('test')).toBeInTheDocument()
    expect(await screen.findByText('commanderdeck')).toBeInTheDocument()

  });
});

