// Konfigurácia Metro (nástroj, ktorý balí JavaScript aplikácie).
// Vychádzame z predvoleného nastavenia Expo a pridáme jednu vec:
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// expo-sqlite obsahuje webovú verziu SQLite v súbore .wasm (WebAssembly).
// Na webe ju nepoužívame (Supabase tam ukladá prihlásenie do localStorage prehliadača),
// ale vývojový server sa ju aj tak pokúsi nájsť – bez tohto riadku skončí chybou
// "Unable to resolve module ./wa-sqlite/wa-sqlite.wasm".
config.resolver.assetExts.push('wasm');

module.exports = config;
