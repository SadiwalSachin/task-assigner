import { create } from "zustand";

interface UIState {
    selectedProjectId:string | null;
    isTaskModalOpen:boolean;

    setProject:(id:string) => void;
    openModal:()=>void
    closeModal:()=>void
}

export const useUIStore = create<UIState>((set)=>({
    selectedProjectId:null,
    isTaskModalOpen:false,
    setProject:(id) => set({selectedProjectId:id}),
    openModal:()=>set({isTaskModalOpen:true}),
    closeModal:()=>set({isTaskModalOpen:false})
}))