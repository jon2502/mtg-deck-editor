
export interface Deckinfo {
    name: string;
    format: string;
    color: string;
    _id: string;
    deck: Array<category>;
    isloading?: boolean 
}

export interface category {
    categoryName: string;
    cards: Array<card>;
    parentId?: string;
}

export interface card {
    count: number;
    set:string; 
    collector_number:string;
    art:string;
    oracleid:string;
}

export interface ApiError {
    error: boolean;
    type: number;
    message: string;
    details: string;
}