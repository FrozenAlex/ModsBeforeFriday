import { create } from "zustand";
/**
 * Unity settings store is used to save which libunity.so should be added to the APK when patching.
 */

export interface UnitySettingsStore {
    /**
     * If true, the game's original libunity.so is kept instead of adding an unstripped one.
     * This is saved between visits.
     */
    skipUnstrippedUnity: boolean;
    /**
     * A libunity.so chosen by the user to add instead of downloading the unstripped one.
     * This is only kept until the page is reloaded.
     */
    customLibunity: File | null;
    setSkipUnstrippedUnity: (skip: boolean) => void;
    setCustomLibunity: (file: File | null) => void;
}

export const useUnitySettingsStore = create<UnitySettingsStore>(set => ({
    skipUnstrippedUnity: window.localStorage.getItem("skipUnstrippedUnity") === "true",
    customLibunity: null,
    setSkipUnstrippedUnity: (skip: boolean) => {
        window.localStorage.setItem("skipUnstrippedUnity", String(skip));
        set(() => ({ skipUnstrippedUnity: skip }));
    },
    setCustomLibunity: (file: File | null) => set(() => ({ customLibunity: file }))
}));
