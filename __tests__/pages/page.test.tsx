import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Page from '../../app/(root)/page'
import Navbar from "@/components/Navbar";
import Overlay from "@/components/Overlay";

import {useParams} from 'next/navigation';
jest.mock('next/navigation');

describe('Page', () => {
  it('renders a heading', () => {
    render(
    <>
      <Overlay/>
      <Navbar/>
      <Page />
    </>
  )

    const heading = screen.getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
  })
})