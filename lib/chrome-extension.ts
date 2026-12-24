const defaultChromeWebStoreUrl =
  "https://chromewebstore.google.com/detail/threejin-games/anafiijfnamhiiggkgojepibhclcmjpm";

export const chromeExtensionWebStoreUrl =
  process.env.NEXT_PUBLIC_CHROME_EXTENSION_URL || defaultChromeWebStoreUrl;
