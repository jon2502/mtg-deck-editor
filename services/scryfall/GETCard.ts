
export const searchCard = async (set: string, collector_number:string) => {
    //gets a specific version of a card
    var url = `https://api.scryfall.com/cards/${set}/${collector_number}`;

    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Scryfall search failed: ${res.status}`);
    }

    const result = await res.json();
    //retun values we need in the application.
    return{
        art:result.image_uris?.normal ?? result.card_faces?.[0]?.image_uris?.normal,
        oracleid:result?.oracle_id ?? result.card_faces?.[0]?.oracle_id
    }
    
    
}