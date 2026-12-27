import '@testing-library/jest-dom'
import { fireEvent, render, screen, waitFor, within, act} from '@testing-library/react'
import Page from '../../app/(root)/Decks/Edit/[id]/page'

import { Decksetting } from '@/context/deck_context'
import { Overlaysetting } from '@/context/overlay_context'

import { searchCard } from '@/services/scryfall/GETCard';
import {useParams} from 'next/navigation';

import mockDeckresponse from '@/__tests__/data/mockgetdeck.json'
import mockavailablemoderncards from '@/__tests__/data/mockavailablemoderncards.json'
import mockavaiablemoderncardswithparams from '@/__tests__/data/mockavaiablemoderncardswithparams.json'
import mockavailablemoderncardsnewpage from '@/__tests__/data/mockavailablemoderncardsnewpage.json'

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

const MockFetches = async () => {
 global.fetch = jest.fn().mockImplementation(async (url) => {
    if (url.includes('localhost:3500/Deck/')) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => mockDeckresponse
      });
    }
    if (url.includes('localhost:3500/Save')) {
      return Promise.resolve({
        ok: true,
        status: 200,
      });
    }
    if (url.includes('https://api.scryfall.com/cards/search?q=f%3Amodern&page=10')) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => mockavailablemoderncardsnewpage
      });
    }
    if (url.includes('api.scryfall.com/cards/search?q=f%3Amodern&page=1')) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => mockavailablemoderncards
      });
    }
    if (url.includes('api.scryfall.com/cards/search?q=name')) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => mockavaiablemoderncardswithparams
      });
    }
    if (url.includes('api.scryfall.com/cards/search?q=f')) {
      return Promise.resolve({
        ok: true,
        status: 200,
        json: async () => mockavailablemoderncards
      });
    }
    throw new Error(`Unexpected fetch URL: ${url}`);
  })
};
describe('Edit deck page', () => {
  beforeEach(() => {
      jest.clearAllMocks();
  });
  
  it('renders page', async () => {
    (useParams as jest.Mock).mockReturnValue({ id: 'testid' });
    MockFetches()

    render(
      <Decksetting>
        <Page />
      </Decksetting>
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

  it("updates the card list using pagination buttons", async () => {
    (useParams as jest.Mock).mockReturnValue({ id: 'testid' });
    MockFetches()
    render(
      <Decksetting>
        <Page />
      </Decksetting>
    )
    await waitFor(() => {
      expect(screen.queryByText('Loading deck...')).not.toBeInTheDocument();
    });

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2)
    })  

    await waitFor(() => {
      const pagination = screen.getByTestId('pagination');
      expect(
        within(pagination).getByRole('button', { name: '10' })
      ).toBeInTheDocument();
    })

    const pagination = screen.getByTestId('pagination');
    const btn10 = within(pagination).getByRole('button', { name: '10' })
    fireEvent.click(btn10)

    await waitFor(() => {
      const pagination = screen.getByTestId('pagination');
      expect(
        within(pagination).getByRole('button', { name: '6' })
      ).toBeInTheDocument();
      expect(
        within(pagination).getByRole('button', { name: '15' })
      ).toBeInTheDocument();
    })
  

  })
  it("navigates two pages forward", async () => {
    (useParams as jest.Mock).mockReturnValue({ id: 'testid' });
    MockFetches()
    
    render(
      <Decksetting>
        <Page />
      </Decksetting>
    )
    await waitFor(() => {
      expect(screen.queryByText('Loading deck...')).not.toBeInTheDocument();
    });

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2)
    })  

    await waitFor(() => {
      const pagination = screen.getByTestId('pagination');
      expect(
        within(pagination).getByRole('button', { name: '>' })
      ).toBeInTheDocument();
    })

    const pagination = screen.getByTestId('pagination');
    const nextbtn = within(pagination).getByRole('button', { name: '>' })
    fireEvent.click(nextbtn);

    await waitFor(() => {
      expect(
        within(pagination).getByRole('button', { name: '2' })
      ).toHaveClass('bg-amber-900');
    });

    fireEvent.click(nextbtn);

    await waitFor(() => {
      expect(
        within(pagination).getByRole('button', { name: '3' })
      ).toHaveClass('bg-amber-900');
    });
  })

  it("navigates two pages forward and one page back", async () => {
        (useParams as jest.Mock).mockReturnValue({ id: 'testid' });
    MockFetches()
    render(
      <Decksetting>
        <Page />
      </Decksetting>
    )
    await waitFor(() => {
      expect(screen.queryByText('Loading deck...')).not.toBeInTheDocument();
    });

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2)
    })  

    const pagination = screen.getByTestId('pagination');

    const nextbtn = within(pagination).getByRole('button', { name: '>' });

    fireEvent.click(nextbtn);

    await waitFor(() => {
      expect(
        within(pagination).getByRole('button', { name: '2' })
      ).toHaveClass('bg-amber-900');
    });

    fireEvent.click(nextbtn);

    await waitFor(() => {
      expect(
        within(pagination).getByRole('button', { name: '3' })
      ).toHaveClass('bg-amber-900');
    });

    const backbtn = within(pagination).getByRole('button', { name: '<' });

    fireEvent.click(backbtn);

    await waitFor(() => {
      expect(
        within(pagination).getByRole('button', { name: '2' })
      ).toHaveClass('bg-amber-900');
    });

  })

  it("navigates to the last page", async () => {
        (useParams as jest.Mock).mockReturnValue({ id: 'testid' });
    MockFetches()
    render(
      <Decksetting>
        <Page />
      </Decksetting>
    )
    await waitFor(() => {
      expect(screen.queryByText('Loading deck...')).not.toBeInTheDocument();
    });

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2)
    })  

    const pagination = screen.getByTestId('pagination');

    const lastbtn = within(pagination).getByRole('button', { name: '>>' });

    fireEvent.click(lastbtn);

    await waitFor(() => {
      expect(
        within(pagination).getByRole('button', { name: '132' })
      ).toHaveClass('bg-amber-900');
    });
  })

  it("navigates to the last page and back to the first page", async () => {
        (useParams as jest.Mock).mockReturnValue({ id: 'testid' });
    MockFetches()
    render(
      <Decksetting>
        <Page />
      </Decksetting>
    )
    await waitFor(() => {
      expect(screen.queryByText('Loading deck...')).not.toBeInTheDocument();
    });

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2)
    })  

    const pagination = screen.getByTestId('pagination');

    const lastbtn = within(pagination).getByRole('button', { name: '>>' });
    const firstbtn = within(pagination).getByRole('button', { name: '<<' });

    fireEvent.click(lastbtn);

    await waitFor(() => {
      expect(
        within(pagination).getByRole('button', { name: '132' })
      ).toHaveClass('bg-amber-900');
    });

    fireEvent.click(firstbtn);
        await waitFor(() => {
      expect(
        within(pagination).getByRole('button', { name: '1' })
      ).toHaveClass('bg-amber-900');
    });

  })

  it("applies all search parameters", async () => {
    (useParams as jest.Mock).mockReturnValue({ id: 'testid' });
    MockFetches()
    render(
      <Decksetting>
        <Page />
      </Decksetting>
    );
    await waitFor(() => {
      expect(screen.queryByText('Loading deck...')).not.toBeInTheDocument();
    });

    await waitFor(() => {
      const InitialCardList = screen.getByTestId("card-list");
      //first card
      expect(InitialCardList.children[0].children[1].children[0]).toHaveTextContent("+2 Mace")
      expect(InitialCardList.children[0].children[1].children[1].children[0]).toHaveTextContent("Artifact — Equipment")
      expect(InitialCardList.children[0].children[1].children[1].children[1]).toHaveTextContent("{1}{W}")
         
      //doubledfaced card
      expect(InitialCardList.children[2].children[1].children[0]).toHaveTextContent("Aang, at the Crossroads // Aang, Destined Savior")
      expect(InitialCardList.children[2].children[1].children[1].children[0]).toHaveTextContent("Legendary Creature — Human Avatar Ally//Legendary Creature — Avatar Ally")
      expect(InitialCardList.children[2].children[1].children[1].children[1]).toHaveTextContent("{2}{G}{W}{U}")

      //Last card
      expect(InitialCardList.children[174].children[1].children[0]).toHaveTextContent("Aerial Volley")
      expect(InitialCardList.children[174].children[1].children[1].children[0]).toHaveTextContent("Instant")
      expect(InitialCardList.children[174].children[1].children[1].children[1]).toHaveTextContent("{G}")
      
      expect(InitialCardList.children).toHaveLength(175)
    })

      const ColorSelector = screen.getByRole('combobox');
      expect(
      await screen.findByText(
          "Exactly these colors"
      )).toBeInTheDocument();
      
      expect(ColorSelector).toHaveValue('=');

      const ColorCheckboxes = screen.getAllByRole('checkbox')
      expect(ColorCheckboxes).toHaveLength(6)

      const nameInput = screen.getByRole('textbox');
      expect(nameInput).toHaveValue('');

      fireEvent.change(ColorSelector, {
        target: {value: '<='}
      })

      fireEvent.click(ColorCheckboxes[2])
      fireEvent.click(ColorCheckboxes[3])

      jest.useFakeTimers();
      fireEvent.change(nameInput, {
        target: {value: 'dragon'}
      })

      await act(async () => {
        jest.advanceTimersByTime(500);
      });

      await waitFor(() => {
        expect(global.fetch).toHaveBeenCalledTimes(6)
        const CardList = screen.getByTestId("card-list");
        expect(CardList.children).toHaveLength(115)
      })
  
  },6000)

  it('updates colors using checkboxes', async () => {
     MockFetches()
    
    render(
      <Decksetting>
        <Page />
      </Decksetting>
    );
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2)
    })

    await waitFor(() => {
      expect(searchCard).toHaveBeenCalledTimes(5);
    });

    const ColorCheckboxes = screen.getAllByRole('checkbox')
    expect(ColorCheckboxes).toHaveLength(6)

    fireEvent.click(ColorCheckboxes[2])
    fireEvent.click(ColorCheckboxes[3])



    fireEvent.click(ColorCheckboxes[5])

    await waitFor(() => {
      expect(
        ColorCheckboxes[2]
      ).not.toBeChecked()
      expect(
        ColorCheckboxes[3]
      ).not.toBeChecked()
    });

    fireEvent.click(ColorCheckboxes[4])
    await waitFor(() => {
      expect(
        ColorCheckboxes[4]
      ).toBeChecked()
    });

    fireEvent.click(ColorCheckboxes[4])
    await waitFor(() => {
        ColorCheckboxes.forEach((box) => {
          expect(box).not.toBeChecked
        })
    });
  })

  it('saves the deck', async () => {
    MockFetches()
    
    render(
      <Decksetting>
        <Page />
      </Decksetting>
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2)
    })

    await waitFor(() => {
      expect(searchCard).toHaveBeenCalledTimes(5);
    });

    const SaveBtn = await screen.getByText('Save')
    fireEvent.click(SaveBtn);
    
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(3)
    })

  })

  it("displays an error when the deck is not found", async () => {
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
      <Decksetting>
        <Page />
      </Decksetting>
    );

    await waitFor(() => {
      expect(screen.getByText('404 Deck not found')).toBeInTheDocument();
      expect(screen.getByText('No deck exists with ID: falseID')).toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalled()
  })
})