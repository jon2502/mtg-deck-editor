
export interface DeckListItem {
  _id: string;
  name: string;
  format: string;
  color: string;
}

export interface DeckInfo {
    name: string;
    format: string;
    color: string;
    _id: string;
    deck: Array<Category>;
    isloading?: boolean 
}

export interface Category {
    categoryName: string;
    cards: Array<Card>;
    parentId?: string;
}

export interface Card {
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