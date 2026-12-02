import type { Status } from '@/types'
import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'

export type StatusFilter = 'all' | Status
export type SortBy = 'none' | 'priority' | 'title'

interface FiltersState {
  query: string
  status: StatusFilter
  sortBy: SortBy

  setQuery: (query: string) => void
  setStatus: (status: StatusFilter) => void
  setSortBy: (sortBy: SortBy) => void
  reset: () => void
}

const initialState = {
  query: '',
  status: 'all' as StatusFilter,
  sortBy: 'none' as SortBy,
}

export const useFiltersStore = create<FiltersState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setQuery: (query) => set({ query }, false, 'filters/setQuery'),
        setStatus: (status) => set({ status }, false, 'filters/setStatus'),
        setSortBy: (sortBy) => set({ sortBy }, false, 'filters/setSortBy'),
        reset: () => set(initialState, false, 'filters/reset'),
      }),
      {
        name: 'taskflow:filters',
        partialize: (state) => ({
          status: state.status,
          sortBy: state.sortBy,
        }),
      },
    ),
    { name: 'FiltersStore' }
  ),
)