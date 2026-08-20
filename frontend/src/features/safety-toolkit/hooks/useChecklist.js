import useLocalStorage from './useLocalStorage';

export default function useChecklist(key){const [checked,setChecked]=useLocalStorage(key,[]);const toggle=item=>setChecked(items=>items.includes(item)?items.filter(value=>value!==item):[...items,item]);const reset=()=>setChecked([]);return {checked,toggle,reset};}
