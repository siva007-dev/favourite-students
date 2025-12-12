import { useContext } from "react";
import { Arrcontext } from "../context/ArrContextProvider";

const Studentlist = () => {
  const { tstudentlist, favstudent, setfavstudent,} =useContext(Arrcontext);

  const handleadd = (addedid) => {
    const exists = favstudent.some((item) => item.id === addedid);
    if (exists) return;

    const selected = tstudentlist.find((item) => item.id === addedid);

    if (selected) {
      setfavstudent((prev) => [...prev, selected]);
    }
  };

  const isFav = (id) => favstudent.some((item) => item.id === id);

  return (
    <div>
      {tstudentlist.map((item,idx) => {
        const disabled = isFav(item.id);

        return (
          <h1
            key={idx}
            className={`text-2xl font-bold flex items-center gap-3 ${disabled ? "opacity-40" : ""}`}
          >
            {item.name}

            <button className="bg-black text-white p-2 border rounded-md" disabled={disabled} onClick={() => handleadd(item.id)}>
              {disabled ? "Added" : "Add to fav"} 
            </button>
          </h1>
        );
      })}
    </div>
  );
};

export default Studentlist;
