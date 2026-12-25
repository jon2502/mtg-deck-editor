
import '@testing-library/jest-dom'
import { renderHook, act } from '@testing-library/react'
import { Overlaysetting, OverlayContext } from "@/context/overlay_context"

import { useContext } from 'react'

const useOverlay = () => useContext(OverlayContext)


describe('Overlay Context', () => {
     let wrapper
    
    beforeEach(() => {
        jest.clearAllMocks();
        wrapper = ({ children }) => (
            <Overlaysetting>{children}</Overlaysetting>
        )
    })

    test('should execute all default context functions', () => {
        const { result } = renderHook(() => useOverlay());
        result.current.toggleOverlaySettings("create")
        result.current.shutdown()
    })

    test('should have an initial false setting and empty values and extra', () => {
        const { result } = renderHook(() => useOverlay());
        expect(result.current.setting).toBeFalsy
        expect(result.current.value).toBeFalsy
        expect(result.current.extra).toEqual({
            deckid: "",
            parentId: "",
            oracleid: "",
            set: "",
            collector_number: "",
        })
    })

    test('replace initials with empty object', () => {
        const { result } = renderHook(() => useOverlay(), { wrapper })
        expect(result.current.setting).toBeFalsy
        expect(result.current.value).toBeFalsy
        expect(result.current.extra).toEqual({})
    })

    test('non allowed value should result in nothing being changeds despite extra values being provided', () => {
        const { result } = renderHook(() => useOverlay(), { wrapper })
        act(() => result.current.toggleOverlaySettings("falsevalue123", {
            deckid: "testid",
            parentId: "Main Deck",
            oracleid: "test",
            set: "sld",
            collector_number: "123"
        }))
        expect(result.current.setting).toBeFalsy
        expect(result.current.value).toBeFalsy
        expect(result.current.extra).toEqual({})
    })

    test('if value is allowed add value to the useState', () => {
        const { result } = renderHook(() => useOverlay(), { wrapper })
        act(() => result.current.toggleOverlaySettings("create"))
        expect(result.current.setting).toBeTruthy
        expect(result.current.value).toEqual("create")
        expect(result.current.extra).toEqual({})
    })

    test('if value is allowed add value and extra values to the useState', () => {
        const { result } = renderHook(() => useOverlay(), { wrapper })
        act(() => result.current.toggleOverlaySettings("create", {
            deckid: "testid",
            parentId: "Main Deck",
            oracleid: "test",
            set: "sld",
            collector_number: "123"
        }))
        expect(result.current.setting).toBeTruthy
        expect(result.current.value).toEqual("create")
        expect(result.current.extra).toEqual({
            deckid: "testid",
            parentId: "Main Deck",
            oracleid: "test",
            set: "sld",
            collector_number: "123"
        })
    })

    test('shutdown should reset setting for overlay', () => {
        const { result } = renderHook(() => useOverlay(), { wrapper })
        act(() => result.current.toggleOverlaySettings("create", {
            deckid: "testid",
            parentId: "Main Deck",
            oracleid: "test",
            set: "sld",
            collector_number: "123"
        }))
        expect(result.current.setting).toBeTruthy
        expect(result.current.value).toEqual("create")
        expect(result.current.extra).toEqual({
            deckid: "testid",
            parentId: "Main Deck",
            oracleid: "test",
            set: "sld",
            collector_number: "123"
        })

        act(() => result.current.shutdown())
        expect(result.current.setting).toBeFalsy
        expect(result.current.value).toBeFalsy
        expect(result.current.extra).toEqual({})

    })
})