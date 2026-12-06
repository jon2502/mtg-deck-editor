import '@testing-library/jest-dom'
import { searchCard } from '@/services/scryfall/GETCard'

const SingleFacedCard = {
  "object": "card",
  "id": "ea3155af-2adc-415e-98c5-52c10de4d853",
  "oracle_id": "2ffc69c3-04bf-4f28-8739-fffd13350300",
  "multiverse_ids": [],
  "tcgplayer_id": 733526,
  "name": "Tecton, Malignant Ruin",
  "lang": "en",
  "released_at": "2027-02-05",
  "uri": "https://api.scryfall.com/cards/ea3155af-2adc-415e-98c5-52c10de4d853",
  "scryfall_uri": "https://scryfall.com/card/nau/341/tecton-malignant-ruin?utm_source=api",
  "layout": "normal",
  "highres_image": true,
  "image_status": "highres_scan",
  "image_updated_at": "2026-11-13T14:23:05Z",
  "image_uris": {
    "small": "https://cards.scryfall.io/small/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.jpg?1794579785",
    "normal": "https://cards.scryfall.io/normal/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.jpg?1794579785",
    "large": "https://cards.scryfall.io/large/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.jpg?1794579785",
    "png": "https://cards.scryfall.io/png/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.png?1794579785",
    "art_crop": "https://cards.scryfall.io/art_crop/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.jpg?1794579785",
    "border_crop": "https://cards.scryfall.io/border_crop/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.jpg?1794579785",
    "thumb": "https://cards.scryfall.io/thumb/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.webp?1794579785",
    "grid": "https://cards.scryfall.io/grid/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.webp?1794579785",
    "display": "https://cards.scryfall.io/display/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.webp?1794579785",
    "art": "https://cards.scryfall.io/art/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.webp?1794579785",
    "crop": "https://cards.scryfall.io/crop/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.webp?1794579785",
    "jpeg": "https://cards.scryfall.io/normal/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.jpg?1794579785"
  },
  "mana_cost": "{6}{B}{B}",
  "cmc": 8.0,
  "type_line": "Legendary Creature — Elemental Kraken",
  "oracle_text": "Fathomless descent — This spell costs {1} less to cast for each permanent card in your graveyard.\nMenace, deathtouch\nWhenever you sacrifice another permanent, draw a card.",
  "power": "5",
  "toughness": "5",
  "colors": [
    "B"
  ],
  "color_identity": [
    "B"
  ],
  "keywords": [
    "Fathomless descent",
    "Menace",
    "Deathtouch"
  ],
  "legalities": {
    "standard": "not_legal",
    "future": "legal",
    "historic": "not_legal",
    "timeless": "not_legal",
    "gladiator": "not_legal",
    "pioneer": "not_legal",
    "modern": "not_legal",
    "legacy": "not_legal",
    "pauper": "not_legal",
    "vintage": "not_legal",
    "penny": "not_legal",
    "commander": "not_legal",
    "oathbreaker": "not_legal",
    "standardbrawl": "not_legal",
    "brawl": "not_legal",
    "competitivebrawl": "not_legal",
    "alchemy": "not_legal",
    "paupercommander": "not_legal",
    "duel": "not_legal",
    "oldschool": "not_legal",
    "premodern": "not_legal",
    "predh": "not_legal",
    "tlr": "not_legal"
  },
  "games": [
    "paper",
    "mtgo",
    "arena"
  ],
  "reserved": false,
  "game_changer": false,
  "foil": true,
  "nonfoil": true,
  "finishes": [
    "nonfoil",
    "foil"
  ],
  "oversized": false,
  "promo": false,
  "reprint": false,
  "variation": false,
  "set_id": "8e82e106-d6c8-4360-8c83-f6b4f8c5ecd1",
  "set": "nau",
  "set_name": "Nauctis: The Sunken Realm",
  "set_type": "expansion",
  "set_uri": "https://api.scryfall.com/sets/8e82e106-d6c8-4360-8c83-f6b4f8c5ecd1",
  "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Anau&unique=prints",
  "scryfall_set_uri": "https://scryfall.com/sets/nau?utm_source=api",
  "rulings_uri": "https://api.scryfall.com/cards/ea3155af-2adc-415e-98c5-52c10de4d853/rulings",
  "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A2ffc69c3-04bf-4f28-8739-fffd13350300&unique=prints",
  "collector_number": "341",
  "digital": false,
  "rarity": "mythic",
  "flavor_text": ". . . but in the darkest depths another power hungers back.",
  "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
  "artist": "Loïc Canavaggia",
  "artist_ids": [
    "f1e2e10b-08be-4e92-8f50-95a72850a811"
  ],
  "illustration_id": "2d9b8552-3743-44d9-a56b-9d8c0ca945ed",
  "border_color": "black",
  "frame": "2015",
  "frame_effects": [
    "legendary"
  ],
  "security_stamp": "oval",
  "full_art": false,
  "textless": false,
  "booster": false,
  "story_spotlight": false,
  "edhrec_rank": 23701,
  "prices": {
    "usd": "40.49",
    "usd_foil": null,
    "usd_etched": null,
    "eur": null,
    "eur_foil": null,
    "tix": null
  },
  "related_uris": {
    "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DTecton%252C%2BMalignant%2BRuin",
    "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DTecton%252C%2BMalignant%2BRuin",
    "edhrec": "https://edhrec.com/route/?cc=Tecton%2C+Malignant+Ruin"
  },
  "purchase_uris": {
    "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F733526%3Fpage%3D1",
    "cardmarket": "https://www.cardmarket.com/en/Magic/Products/Search?referrer=scryfall&searchString=Tecton%2C+Malignant+Ruin&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
    "cardhoarder": "https://www.cardhoarder.com/cards?affiliate_id=scryfall&data%5Bsearch%5D=Tecton%2C+Malignant+Ruin&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
  }
}

const SingleFacedCardResult = {
    art:"https://cards.scryfall.io/normal/front/e/a/ea3155af-2adc-415e-98c5-52c10de4d853.jpg?1794579785",
    oracleid: "2ffc69c3-04bf-4f28-8739-fffd13350300"
}

const DoubleFacedCard = {
  "object": "card",
  "id": "514d53be-6ade-4f73-a844-e9ae2dafd6ce",
  "oracle_id": "df34a6ad-ae1c-4470-8c9e-49815bba1973",
  "multiverse_ids": [
    435392,
    435393
  ],
  "mtgo_id": 65492,
  "mtgo_foil_id": 65493,
  "arena_id": 66441,
  "tcgplayer_id": 145361,
  "cardmarket_id": 301556,
  "name": "Dowsing Dagger // Lost Vale",
  "lang": "en",
  "released_at": "2017-09-29",
  "uri": "https://api.scryfall.com/cards/514d53be-6ade-4f73-a844-e9ae2dafd6ce",
  "scryfall_uri": "https://scryfall.com/card/xln/235/dowsing-dagger-lost-vale?utm_source=api",
  "layout": "transform",
  "highres_image": true,
  "image_status": "highres_scan",
  "image_updated_at": "2026-07-13T09:41:52Z",
  "cmc": 2.0,
  "type_line": "Artifact — Equipment // Land",
  "color_identity": [],
  "keywords": [
    "Transform",
    "Equip"
  ],
  "produced_mana": [
    "B",
    "G",
    "R",
    "U",
    "W"
  ],
  "card_faces": [
    {
      "object": "card_face",
      "name": "Dowsing Dagger",
      "mana_cost": "{2}",
      "type_line": "Artifact — Equipment",
      "oracle_text": "When this Equipment enters, target opponent creates two 0/2 green Plant creature tokens with defender.\nEquipped creature gets +2/+1.\nWhenever equipped creature deals combat damage to a player, you may transform this Equipment.\nEquip {2}",
      "colors": [],
      "artist": "Florian de Gesincourt",
      "artist_id": "f28c54ff-bbe3-485d-81a4-b2cb49430a52",
      "illustration_id": "01a293c1-a060-4301-940e-83c32496cd7e",
      "image_uris": {
        "small": "https://cards.scryfall.io/small/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "normal": "https://cards.scryfall.io/normal/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "large": "https://cards.scryfall.io/large/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "png": "https://cards.scryfall.io/png/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.png?1783935712",
        "art_crop": "https://cards.scryfall.io/art_crop/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "border_crop": "https://cards.scryfall.io/border_crop/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "thumb": "https://cards.scryfall.io/thumb/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "grid": "https://cards.scryfall.io/grid/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "display": "https://cards.scryfall.io/display/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "art": "https://cards.scryfall.io/art/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "crop": "https://cards.scryfall.io/crop/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "jpeg": "https://cards.scryfall.io/normal/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712"
      }
    },
    {
      "object": "card_face",
      "name": "Lost Vale",
      "mana_cost": "",
      "type_line": "Land",
      "oracle_text": "(Transforms from Dowsing Dagger.)\n{T}: Add three mana of any one color.",
      "colors": [],
      "flavor_text": "The pirates had ventured into the interior for treasure. They found something far greater.",
      "artist": "Florian de Gesincourt",
      "artist_id": "f28c54ff-bbe3-485d-81a4-b2cb49430a52",
      "illustration_id": "e993c9ed-e012-4a16-b57f-1d7282264d5c",
      "image_uris": {
        "small": "https://cards.scryfall.io/small/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "normal": "https://cards.scryfall.io/normal/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "large": "https://cards.scryfall.io/large/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "png": "https://cards.scryfall.io/png/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.png?1783935712",
        "art_crop": "https://cards.scryfall.io/art_crop/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "border_crop": "https://cards.scryfall.io/border_crop/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
        "thumb": "https://cards.scryfall.io/thumb/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "grid": "https://cards.scryfall.io/grid/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "display": "https://cards.scryfall.io/display/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "art": "https://cards.scryfall.io/art/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "crop": "https://cards.scryfall.io/crop/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.webp?1783935712",
        "jpeg": "https://cards.scryfall.io/normal/back/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712"
      }
    }
  ],
  "all_parts": [
    {
      "object": "related_card",
      "id": "4a8b3030-5495-404b-938c-8c4a387a1341",
      "component": "combo_piece",
      "name": "Ixalan Checklist",
      "type_line": "Card",
      "uri": "https://api.scryfall.com/cards/4a8b3030-5495-404b-938c-8c4a387a1341"
    },
    {
      "object": "related_card",
      "id": "642d1d93-22d0-43f9-8691-6790876185a0",
      "component": "token",
      "name": "Plant",
      "type_line": "Token Creature — Plant",
      "uri": "https://api.scryfall.com/cards/642d1d93-22d0-43f9-8691-6790876185a0"
    },
    {
      "object": "related_card",
      "id": "514d53be-6ade-4f73-a844-e9ae2dafd6ce",
      "component": "combo_piece",
      "name": "Dowsing Dagger // Lost Vale",
      "type_line": "Artifact — Equipment // Land",
      "uri": "https://api.scryfall.com/cards/514d53be-6ade-4f73-a844-e9ae2dafd6ce"
    }
  ],
  "legalities": {
    "standard": "not_legal",
    "future": "not_legal",
    "historic": "legal",
    "timeless": "legal",
    "gladiator": "legal",
    "pioneer": "legal",
    "modern": "legal",
    "legacy": "legal",
    "pauper": "not_legal",
    "vintage": "legal",
    "penny": "legal",
    "commander": "legal",
    "oathbreaker": "legal",
    "standardbrawl": "not_legal",
    "brawl": "legal",
    "competitivebrawl": "legal",
    "alchemy": "not_legal",
    "paupercommander": "not_legal",
    "duel": "legal",
    "oldschool": "not_legal",
    "premodern": "not_legal",
    "predh": "not_legal",
    "tlr": "legal"
  },
  "games": [
    "arena",
    "paper",
    "mtgo"
  ],
  "reserved": false,
  "game_changer": false,
  "foil": true,
  "nonfoil": true,
  "finishes": [
    "nonfoil",
    "foil"
  ],
  "oversized": false,
  "promo": false,
  "reprint": false,
  "variation": false,
  "set_id": "fe0dad85-54bc-4151-9200-d68da84dd0f2",
  "set": "xln",
  "set_name": "Ixalan",
  "set_type": "expansion",
  "set_uri": "https://api.scryfall.com/sets/fe0dad85-54bc-4151-9200-d68da84dd0f2",
  "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Axln&unique=prints",
  "scryfall_set_uri": "https://scryfall.com/sets/xln?utm_source=api",
  "rulings_uri": "https://api.scryfall.com/cards/514d53be-6ade-4f73-a844-e9ae2dafd6ce/rulings",
  "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3Adf34a6ad-ae1c-4470-8c9e-49815bba1973&unique=prints",
  "collector_number": "235",
  "digital": false,
  "rarity": "rare",
  "artist": "Florian de Gesincourt",
  "artist_ids": [
    "f28c54ff-bbe3-485d-81a4-b2cb49430a52"
  ],
  "border_color": "black",
  "frame": "2015",
  "frame_effects": [
    "compasslanddfc"
  ],
  "security_stamp": "oval",
  "full_art": false,
  "textless": false,
  "booster": true,
  "story_spotlight": false,
  "edhrec_rank": 2461,
  "penny_rank": 8209,
  "prices": {
    "usd": "5.87",
    "usd_foil": "9.01",
    "usd_etched": null,
    "eur": "5.43",
    "eur_foil": "7.40",
    "tix": "0.02"
  },
  "related_uris": {
    "gatherer": "https://gatherer.wizards.com/Pages/Card/Details.aspx?multiverseid=435392&printed=false",
    "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DDowsing%2BDagger%2B%252F%252F%2BLost%2BVale",
    "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DDowsing%2BDagger%2B%252F%252F%2BLost%2BVale",
    "edhrec": "https://edhrec.com/route/?cc=Dowsing+Dagger"
  },
  "purchase_uris": {
    "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F145361%3Fpage%3D1",
    "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=301556&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
    "cardhoarder": "https://www.cardhoarder.com/cards/65492?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
  }
}

const DoubleFacedCardResult = {
    art: "https://cards.scryfall.io/normal/front/5/1/514d53be-6ade-4f73-a844-e9ae2dafd6ce.jpg?1783935712",
    oracleid: "df34a6ad-ae1c-4470-8c9e-49815bba1973" 
}

const SplitCard = {
  "object": "card",
  "id": "1c4c2765-2fb0-43f2-9e50-934405d108d2",
  "oracle_id": "44443716-8356-40cd-a879-35264b29108c",
  "multiverse_ids": [],
  "resource_id": "0302E24EE77E2D482C989A622B7A52C2D884278F5B274B8324B8EB970226E052",
  "mtgo_id": 150161,
  "tcgplayer_id": 689084,
  "cardmarket_id": 882883,
  "name": "Scheming Silvertongue // Sign in Blood",
  "lang": "en",
  "released_at": "2026-04-24",
  "uri": "https://api.scryfall.com/cards/1c4c2765-2fb0-43f2-9e50-934405d108d2",
  "scryfall_uri": "https://scryfall.com/card/sos/329/scheming-silvertongue-sign-in-blood?utm_source=api",
  "layout": "prepare",
  "highres_image": true,
  "image_status": "highres_scan",
  "image_updated_at": "2026-07-13T00:46:34Z",
  "image_uris": {
    "small": "https://cards.scryfall.io/small/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.jpg?1783903594",
    "normal": "https://cards.scryfall.io/normal/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.jpg?1783903594",
    "large": "https://cards.scryfall.io/large/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.jpg?1783903594",
    "png": "https://cards.scryfall.io/png/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.png?1783903594",
    "art_crop": "https://cards.scryfall.io/art_crop/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.jpg?1783903594",
    "border_crop": "https://cards.scryfall.io/border_crop/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.jpg?1783903594",
    "thumb": "https://cards.scryfall.io/thumb/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.webp?1783903594",
    "grid": "https://cards.scryfall.io/grid/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.webp?1783903594",
    "display": "https://cards.scryfall.io/display/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.webp?1783903594",
    "art": "https://cards.scryfall.io/art/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.webp?1783903594",
    "crop": "https://cards.scryfall.io/crop/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.webp?1783903594",
    "jpeg": "https://cards.scryfall.io/normal/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.jpg?1783903594"
  },
  "mana_cost": "{1}{B} // {B}{B}",
  "cmc": 2.0,
  "type_line": "Creature — Vampire Warlock // Sorcery",
  "power": "1",
  "toughness": "3",
  "colors": [
    "B"
  ],
  "color_identity": [
    "B"
  ],
  "keywords": [
    "Flying",
    "Lifelink",
    "Prepared"
  ],
  "card_faces": [
    {
      "object": "card_face",
      "name": "Scheming Silvertongue",
      "mana_cost": "{1}{B}",
      "type_line": "Creature — Vampire Warlock",
      "oracle_text": "Flying, lifelink\nAt the beginning of your second main phase, if you gained 2 or more life this turn, this creature becomes prepared. (While it's prepared, you may cast a copy of its spell. Doing so unprepares it.)",
      "power": "1",
      "toughness": "3",
      "artist": "Anna Steinbauer",
      "artist_id": "3516496c-c279-4b56-8239-720683d03ae0",
      "illustration_id": "800771b7-4207-4325-a0c1-ef05cb5b46be"
    },
    {
      "object": "card_face",
      "name": "Sign in Blood",
      "mana_cost": "{B}{B}",
      "type_line": "Sorcery",
      "oracle_text": "Target player draws two cards and loses 2 life.",
      "artist": "Anna Steinbauer",
      "artist_id": "3516496c-c279-4b56-8239-720683d03ae0"
    }
  ],
  "legalities": {
    "standard": "legal",
    "future": "legal",
    "historic": "legal",
    "timeless": "legal",
    "gladiator": "legal",
    "pioneer": "legal",
    "modern": "legal",
    "legacy": "legal",
    "pauper": "not_legal",
    "vintage": "legal",
    "penny": "legal",
    "commander": "legal",
    "oathbreaker": "legal",
    "standardbrawl": "legal",
    "brawl": "legal",
    "competitivebrawl": "legal",
    "alchemy": "legal",
    "paupercommander": "not_legal",
    "duel": "legal",
    "oldschool": "not_legal",
    "premodern": "not_legal",
    "predh": "not_legal",
    "tlr": "legal"
  },
  "games": [
    "paper",
    "mtgo"
  ],
  "reserved": false,
  "game_changer": false,
  "foil": true,
  "nonfoil": true,
  "finishes": [
    "nonfoil",
    "foil"
  ],
  "oversized": false,
  "promo": false,
  "reprint": false,
  "variation": false,
  "set_id": "e487c9ce-5e76-4756-bcd0-e4b7db5c38a3",
  "set": "sos",
  "set_name": "Secrets of Strixhaven",
  "set_type": "expansion",
  "set_uri": "https://api.scryfall.com/sets/e487c9ce-5e76-4756-bcd0-e4b7db5c38a3",
  "set_search_uri": "https://api.scryfall.com/cards/search?order=set&q=e%3Asos&unique=prints",
  "scryfall_set_uri": "https://scryfall.com/sets/sos?utm_source=api",
  "rulings_uri": "https://api.scryfall.com/cards/1c4c2765-2fb0-43f2-9e50-934405d108d2/rulings",
  "prints_search_uri": "https://api.scryfall.com/cards/search?order=released&q=oracleid%3A44443716-8356-40cd-a879-35264b29108c&unique=prints",
  "collector_number": "329",
  "digital": false,
  "rarity": "rare",
  "card_back_id": "0aeebaf5-8c7d-4636-9e82-8c27447861f7",
  "artist": "Anna Steinbauer",
  "artist_ids": [
    "3516496c-c279-4b56-8239-720683d03ae0"
  ],
  "illustration_id": "800771b7-4207-4325-a0c1-ef05cb5b46be",
  "border_color": "black",
  "frame": "2015",
  "frame_effects": [
    "extendedart"
  ],
  "security_stamp": "oval",
  "full_art": false,
  "textless": false,
  "booster": false,
  "story_spotlight": false,
  "edhrec_rank": 3166,
  "penny_rank": 3980,
  "prices": {
    "usd": "2.51",
    "usd_foil": "3.16",
    "usd_etched": null,
    "eur": "1.63",
    "eur_foil": "2.60",
    "tix": "0.04"
  },
  "related_uris": {
    "tcgplayer_infinite_articles": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Farticles&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Farticles%3FproductLineName%3Dmagic%26q%3DScheming%2BSilvertongue%2B%252F%252F%2BSign%2Bin%2BBlood",
    "tcgplayer_infinite_decks": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&trafcat=tcgplayer.com%2Fsearch%2Fdecks&u=https%3A%2F%2Fwww.tcgplayer.com%2Fsearch%2Fdecks%3FproductLineName%3Dmagic%26q%3DScheming%2BSilvertongue%2B%252F%252F%2BSign%2Bin%2BBlood",
    "edhrec": "https://edhrec.com/route/?cc=Scheming+Silvertongue"
  },
  "purchase_uris": {
    "tcgplayer": "https://partner.tcgplayer.com/c/4931599/1830156/21018?subId1=api&u=https%3A%2F%2Fwww.tcgplayer.com%2Fproduct%2F689084%3Fpage%3D1",
    "cardmarket": "https://www.cardmarket.com/en/Magic/Products?idProduct=882883&referrer=scryfall&utm_campaign=card_prices&utm_medium=text&utm_source=scryfall",
    "cardhoarder": "https://www.cardhoarder.com/cards/150161?affiliate_id=scryfall&ref=card-profile&utm_campaign=affiliate&utm_medium=card&utm_source=scryfall"
  }
}

const SplitCardResult = {
    art: 	"https://cards.scryfall.io/normal/front/1/c/1c4c2765-2fb0-43f2-9e50-934405d108d2.jpg?1783903594",
    oracleid: "44443716-8356-40cd-a879-35264b29108c" 
}

describe('Get specific card', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('test getting singled faced card', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => SingleFacedCard
        })

        const result = await searchCard("nau", "341")
        expect(result).toEqual(SingleFacedCardResult);
    })

    it('test getting doubled faced card', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => DoubleFacedCard
        })

        const result = await searchCard("xln", "235")
        expect(result).toEqual(DoubleFacedCardResult);
    })

    it('test getting split card', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => SplitCard
        })

        const result = await searchCard("sos", "329")
        expect(result).toEqual(SplitCardResult);
    })
})

describe('Error testing', () => {
    it('card not found', async () => {
        global.fetch = jest.fn().mockResolvedValue({
            "object": "error",
            "code": "not_found",
            "status": 404,
            "details": "No card found with the given ID or set code and collector number."
        })

        try {
            await searchCard("sos", "3291");
            fail("Expected searchCard to throw an error");
        } catch (error) {
        expect((error as Error).message)
            .toBe("Scryfall search failed: 404");
    }    })
})