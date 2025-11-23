type LocalStorageSetValue = string;
type LocalStorageReturnValue = LocalStorageSetValue | null;
type UseLocalStorage = (key: string) => [
  value: LocalStorageReturnValue,
  {
    setItem: (value: LocalStorageSetValue) => void;
    removeItem: () => void;
  },
];

export const useLocalStorage: UseLocalStorage = (key) => {

	const value = localStorage.getItem(key);
	const setItem = (value: LocalStorageSetValue) => {
		localStorage.setItem(key, value);
	};
	const removeItem = () => {
		localStorage.removeItem(key);
	};
	
	return [value, { setItem, removeItem }];
};