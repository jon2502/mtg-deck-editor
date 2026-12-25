import '@testing-library/jest-dom'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import Page from '@/app/(root)/Decks/page'
import Navbar from "@/components/Navbar";
import Overlay from "@/components/Overlay";
import { Decksetting } from "@/context/deck_context"
import { Overlaysetting } from '@/context/overlay_context'

import mockdecklists from '@/__tests__/data/mocklistofdecks.json'
import overlay from '@/components/Overlay';

jest.mock('next/navigation');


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

  it('delets a deck from then list', async () => {
    
    render(
      <Overlaysetting>
      <Decksetting>
        <Overlay/>
        <Page />
      </Decksetting>
      </Overlaysetting>
    );

    const deleteButton = await screen.findByTestId("delete-deck-1");
    fireEvent.click(deleteButton);

    expect(
      await screen.findByText("Are you sure that you want to delete this deck")
    ).toBeInTheDocument();

    const YesButton = screen.getByText("Yes")
    fireEvent.click(YesButton);
    expect(global.fetch).toHaveBeenCalledTimes(2);

    await  waitFor(() => {
      expect(screen.queryByText('test')).not.toBeInTheDocument();
      expect(screen.queryByText('Are you sure that you want to delete this deck')).not.toBeInTheDocument();
    });

    await waitFor(() => {
      const deckList = screen.getByTestId("deck-list");
      expect(deckList.children.length).toBe(1);
    });
  })
});

