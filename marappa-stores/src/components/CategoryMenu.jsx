import { useState } from "react";

const DATA = {
  stationery: {
    "School Supplies": {
      Pens: ["Ball Pen", "Gel Pen"],
      Pencils: ["HB Pencil", "Colour Pencil"],
      "Glue & Tape": ["Fevicol", "Paper Tape"],
    },
    "Office Supplies": {
      Files: ["Plastic File", "Ring File"],
      Notebooks: ["Spiral Notebook", "Long Notebook"],
    },
  },
  grocery: {
    "Food Grains": {
      Rice: ["Basmati Rice", "Brown Rice"],
      Dals: ["Toor Dal", "Moong Dal"],
    },
  },
};

export default function CategoryMenu() {
  const [open, setOpen] = useState(false);
  const [main, setMain] = useState("stationery");
  const [sub, setSub] = useState("");

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen((p) => !p)}
        style={{ padding: 8, background: "#6fbf00", color: "#fff", border: "none" }}
      >
        Shop by Category ⬇
      </button>

      {open && (
        <div style={box}>
          {/* COLUMN 1 */}
          <div style={col1}>
            <p onClick={() => { setMain("stationery"); setSub(""); }}>✏️ Stationery</p>
            <p onClick={() => { setMain("grocery"); setSub(""); }}>🥦 Grocery</p>
          </div>

          {/* COLUMN 2 */}
          <div style={col2}>
            {Object.keys(DATA[main]).map((c) => (
              <p
                key={c}
                onClick={() => setSub(c)}
                style={{
                  cursor: "pointer",
                  fontWeight: sub === c ? "bold" : "normal",
                  color: sub === c ? "#27ae60" : "#000",
                }}
              >
                {c}
              </p>
            ))}
          </div>

          {/* COLUMN 3 */}
          <div style={col3}>
            {!sub && <p style={{ color: "#888" }}>Click a sub-category →</p>}

            {sub &&
              Object.entries(DATA[main][sub]).map(([grp, items]) => (
                <div key={grp}>
                  <b>{grp}</b>
                  {items.map((i) => (
                    <p key={i} style={{ marginLeft: 10 }}>{i}</p>
                  ))}
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

const box = { display: "flex", position: "absolute", top: 40, background: "#fff", boxShadow: "0 0 10px rgba(0,0,0,.2)", zIndex: 99 };
const col1 = { width: 150, background: "#222", color: "#fff", padding: 10 };
const col2 = { width: 220, padding: 10, borderRight: "1px solid #ddd" };
const col3 = { width: 300, padding: 10 };
