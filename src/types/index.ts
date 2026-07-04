// Blueprint
export interface ItemData {
  id: number;
  name: string;
  quantity: number;
  checked: boolean;
}

// Component Props
export interface FormProps {
  onAdd: (item: ItemData) => void;
}

export interface StuffProps {
  items: ItemData[];
  onDelete: (id: number) => void;
  onChecked: (id: number) => void;
  onClear: () => void;
  // tambahkan lagi jika tambah props
}

export interface ItemProps {
  item: ItemData;
  onDelete: (id: number) => void;
  onChecked: (id: number) => void;
}

export interface FooterProps {
  items: ItemData[];
}
