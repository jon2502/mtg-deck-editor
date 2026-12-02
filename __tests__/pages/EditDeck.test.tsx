import '@testing-library/jest-dom'
import { render, screen, waitFor } from '@testing-library/react'
import Page from '../../app/(root)/Decks/Edit/[id]/page'

import {useParams} from 'next/navigation';
import { DeckContext } from '@/context/deck_context';
jest.mock('next/navigation');
(useParams as jest.Mock).mockReturnValue({ id: 'test' });

describe('Edit deck page', () => {
  it('renders page', async () => {
    render(<Page />);
  })
})