import '@testing-library/jest-dom'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import Navbar from "@/components/Navbar";
import Overlay from "@/components/Overlay";
import { Overlaysetting } from '@/context/overlay_context'
import { Router } from 'next/router';

const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
    useRouter: () => ({
        push: mockPush
    }),
}));

global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => Promise.resolve('123')
})
describe('navbar tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('render navbar', async () => {
    render(
      <Overlaysetting>
        <Overlay />
        <Navbar />
      </Overlaysetting>
    );
    
    expect(await screen.findByText('Decks')).toBeInTheDocument()
    expect(await screen.findByText('Create New Deck')).toBeInTheDocument()

  });

    it('renders and clicks new deck button', async () => {
        render(
            <Overlaysetting>
            <Overlay />
            <Navbar />
            </Overlaysetting>
        );

        const NewDeckBtn = await screen.getByText('Create New Deck')
        fireEvent.click(NewDeckBtn);

        const formatSelect = screen.getByRole('combobox');

        expect(
        await screen.findByText(
            "Standard"
        )).toBeInTheDocument();

        expect(await formatSelect).toHaveValue('standard');

        const nameInput = screen.getByRole('textbox');

        fireEvent.change(nameInput, {
        target: { value: 'Test Deck' }
        });

        expect(nameInput).toHaveValue('Test Deck');

        fireEvent.change(formatSelect, {
            target: { value: 'pioneer' }
        });

        expect(
        await screen.findByText(
            "Pioneer"
        )).toBeInTheDocument();

        expect(await formatSelect).toHaveValue('pioneer');

        const YesButton = screen.getByText("Create")
        fireEvent.click(YesButton);

        waitFor(() => {
            expect(mockPush).toHaveBeenCalledWith('/Decks/Edit/123');
        })
    })

    it('renders and clicks new deck button without creating', async () => {
        render(
            <Overlaysetting>
            <Overlay />
            <Navbar />
            </Overlaysetting>
        );

        const NewDeckBtn = await screen.getByText('Create New Deck')
        fireEvent.click(NewDeckBtn);

        const CancleBtn = await screen.getByText('Cancel')
        fireEvent.click(CancleBtn);

        waitFor(() => {
            expect(screen.queryByText('Create New Deck')).not.toBeInTheDocument();
            expect(screen.queryByText('Cancel')).not.toBeInTheDocument();
        });
    })

});
