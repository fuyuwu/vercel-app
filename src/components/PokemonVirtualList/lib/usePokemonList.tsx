'use client';

import { useState, useEffect, useCallback } from "react";
import { IPokemonListItem } from "./types";

const API_BASE = "https://pokeapi.co/api/v2/pokemon";
const SPRITE_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

interface IPokeApiResult {
  name: string;
  url: string;
}

const getIdFromUrl = (url: string): number => {
  const segments = url.split("/").filter(Boolean);
  return Number(segments[segments.length - 1]);
};

const fetchPokemons = async (limit: number, signal: AbortSignal): Promise<IPokemonListItem[]> => {
  const res = await fetch(`${API_BASE}?limit=${limit}&offset=0`, { signal });
  if (!res.ok) throw new Error(`PokeAPI responded with ${res.status}`);
  const data: { results: IPokeApiResult[] } = await res.json();
  return data.results.map((item) => {
    const id = getIdFromUrl(item.url);
    return { id, name: item.name, imageUrl: `${SPRITE_BASE}/${id}.png` };
  });
};

const usePokemonList = (limit = 1302) => {
  const [pokemons, setPokemons] = useState<IPokemonListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    fetchPokemons(limit, signal)
      .then((list) => {
        if (signal.aborted) return;
        setPokemons(list);
        setIsLoading(false);
      })
      .catch(() => {
        if (signal.aborted) return;
        setIsError(true);
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [limit, attempt]);

  const refetch = useCallback(() => {
    setIsLoading(true);
    setIsError(false);
    setAttempt((n) => n + 1);
  }, []);

  return { pokemons, isLoading, isError, refetch };
};

export default usePokemonList;
