/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** ID на Meta Pixel (само цифри). Празно = без пиксел и без банер за съгласие. */
  readonly VITE_META_PIXEL_ID?: string;
}
