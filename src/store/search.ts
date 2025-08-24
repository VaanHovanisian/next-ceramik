import {create} from "zustand";

interface SearchState {
    searchValue: string;
    setSearchValue: (searchValue: string) => void;
  }
  
  export const useSearchStore = create<SearchState>((set) => ({
    searchValue: "",
    setSearchValue: (searchValue) => set({ searchValue: searchValue }),
  }));
