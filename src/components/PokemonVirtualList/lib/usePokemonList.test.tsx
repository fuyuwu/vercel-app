import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';
import usePokemonList from './usePokemonList';

const fetchMock = vi.fn();
const originalFetch = globalThis.fetch;
const okResponse = () =>
  new Response(JSON.stringify({ results: [{ name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' }] }));

beforeEach(() => {
  fetchMock.mockReset();
  globalThis.fetch = fetchMock;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe('usePokemonList', () => {
  it('HTTP 錯誤會進入錯誤狀態，重試後恢復', async () => {
    fetchMock.mockResolvedValueOnce(new Response(JSON.stringify({ results: [] }), { status: 500 }));
    fetchMock.mockResolvedValueOnce(okResponse());
    const { result } = renderHook(() => usePokemonList());

    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.isLoading).toBe(false);

    act(() => result.current.refetch());
    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.pokemons).toHaveLength(1));
    expect(result.current.isError).toBe(false);
    expect(result.current.pokemons[0].id).toBe(25);
  });

  it('卸載時取消請求', () => {
    fetchMock.mockReturnValue(new Promise(() => {}));
    const { unmount } = renderHook(() => usePokemonList());
    const { signal } = fetchMock.mock.calls[0][1] as { signal: AbortSignal };

    expect(signal.aborted).toBe(false);
    unmount();
    expect(signal.aborted).toBe(true);
  });
});
