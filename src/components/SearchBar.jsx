import { useState } from "react";
export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  return (
    <div style={{ alignItems: "center",
    display: "flex",
    justifyContent: "center"}}>
         <input
        style={{ width: '50%', height: '30px', border: '1px solid blue', borderRadius: '2px' }}
      placeholder="Search movies..."
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onSearch(e.target.value);
      }}
    />
    </div>
   
  );
}
