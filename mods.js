// ITT SZERKESZD a linkeket és a modokat.

const DISCORD_INVITE = "https://discord.gg/ycRH89BYAd";
const YOUTUBE = "";       // nem kötelező
const FACEBOOK = "";      // nem kötelező
const INSTAGRAM = "";     // nem kötelező

// Modonként egy { ... } blokk. "link": ahová a fájlt feltöltötted (Google Drive, MediaFire, GitHub Releases).
// "image" nem kötelező: tedd a képet az oldal fájljai mellé, és írd be a nevét, pl. "buszom.jpg".
const VEHICLES = [
  { pinned: false, name: "Volvo SIE Series – SIE-954", version: "Módosítás (DLC-re)", authors: "Mityke", updated: "2026.06.10",
    note: "A mod a SIE-954 Rendszámú autóbuszt tartalmazza, helyeken a busz nem valós kivitelezésű, de ettől függetlenül reméljük majd tetszik nektek! -- Amennyiben tömeges hibát észleletek jelezzétek felém privátban, mert hibák jelentkezhetnek!", image: "SIE954.png", link: "https://mega.nz/file/6FwXgKBa#Q0wLVNlobWpZqWbVuPl7NqW39UzetjIwwOHoX1KCfzA" },
  { pinned: false, name: "Volvo 7700 - JKM-656", version: "Festés", authors: "TT285", updated: "2026.08.23",
    note: "Szeretném közzétenni első érdembeli OMSI 2 festésmet, ami a JKM-656 rendszámú Volvo 7000 autóbuszt tartalmazza.", image: "JKM656.png", link: "https://mega.nz/file/7EhlQKwL#hcceNEjUdTVTqcCNjHcHSOywt0kuVaBUOizffMw_1ow" },
  { pinned: false, name: "Neoman - MRP-072", version: "Festés", authors: "Mityke", updated: "2026.10.14",
    note: "A modifikáció kizárólag a Festést tartalmazza, egyéb modifikáció nem érhető el jelenleg.", image: "MRP072.png", link: "https://mega.nz/file/CZ41HRKY#3Bg17MEKAJi_O2JqNOioFv0YgMJqjBJKE5rdweANKqY" },  
  { pinned: true, name: "Volvo - LMG Series (LMG-140)", version: "Módosítás (DLC-re)", authors: "Mityke", trailer: "https://www.youtube.com/watch?v=b45Clvc8eQ4&t=19s", updated: " Készül. ",
    note: "WIP", images: ["LMG140.png", "LMG140-2.png"], link: "" },  
];

const MAPS = [
    { pinned: false,  name: "Budapest Cinkota", version: "Pálya", authors: "TT285, Mityke, MFW-515", updated: " Készül. ",
    note: "WIP", image: "Cinkota.png", link: "" },  
];
