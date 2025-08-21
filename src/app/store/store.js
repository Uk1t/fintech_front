import {create} from 'zustand';

export const useAnchorStore = create((set) => ({
    activeAnchor: 'main',
    setActiveAnchor: (activeAnchor) => set({ activeAnchor }),
}));

export const usePopupCallback = create((set) => ({
    showPopupCallback: false,
    setShowPopupCallback: (val) => set({ showPopupCallback: val })
}));

export const useViewPortStore = create((set) => ({
    isMobile: false,
    setIsMobile: (newValue) => set({ isMobile: newValue })
}));