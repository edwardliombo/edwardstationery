import { useState } from "react";

const Products = () => {
  const [jumla, setJumla] = useState(0);
  const [status, setStatus] = useState(false);
  const [formInput, setFormInput] = useState({
    jina: "",
    maelezo: "",
    tarehe: "",
    idadi: "",
    tshs: "",
    jumla: 0,
  });

  const madeniForm = async (e) => {
    e.preventDefault();

    const jina = formInput.jina.toUpperCase();
    const maelezo = formInput.maelezo.toUpperCase();
    const tarehe = formInput.tarehe;
    const idadi = Number(formInput.idadi);
    const tshs = Number(formInput.tshs);

    const total = idadi * tshs;
    const results = total.toLocaleString();

    // update jumla state
    setJumla(results);

    // validation: check required fields
    if (jina && tarehe && maelezo && idadi > 0 && tshs > 0) {
      setStatus(true);
    } else {
      setStatus(false);
      return; // stop if invalid
    }

    const dataObject = {
      jina,
      tarehe,
      maelezo,
      idadi,
      tshs,
      jumla: total, // send numeric value to backend
    };

    await fetch("http://localhost:8080/api/madeni", {
      headers: { "Content-Type": "application/json" },
      method: "POST",
      body: JSON.stringify(dataObject),
    });

    // reset form
    setFormInput({
      jina: "",
      maelezo: "",
      tarehe: "",
      idadi: "",
      tshs: "",
      jumla: 0,
    });

    console.log(dataObject);
  };

  return (
    <section className="md:w-[70%] p-4 mx-auto">
      <h1 className="bg-sky-500 p-4 rounded-t-md text-white font-bold">
        FORM YA MADENI
      </h1>
      <form className="flex flex-col" onSubmit={madeniForm}>
        <section className="flex gap-4 p-4">
          <div className="md:flex gap-4">
            <h1>Jina la Mdaiwa: </h1>
            <input
              className="md:bg-sky-50 w-auto p-2 outline-none rounded-sm"
              type="text"
              value={formInput.jina}
              onChange={(e) =>
                setFormInput({ ...formInput, jina: e.target.value })
              }
            />
          </div>
          <div className="md:flex gap-4">
            <h1>Tarehe ya Mkopo:</h1>
            <input
              type="date"
              value={formInput.tarehe}
              onChange={(e) =>
                setFormInput({ ...formInput, tarehe: e.target.value })
              }
              className="scheme-light dark:scheme-dark"
            />
          </div>
        </section>

        <section>
          <h1 className="border-b-2 border-sky-500 pl-4 pb-2 pt-4 font-bold text-sky-500">
            MAELEZO YA MKOPO
          </h1>
          <div className="md:flex">
            <section className="flex justify-between">
              <textarea
                value={formInput.maelezo}
                onChange={(e) =>
                  setFormInput({ ...formInput, maelezo: e.target.value })
                }
                className="bg-sky-100 rounded-sm p-2"
                rows={6}
                cols={81}
              />
            </section>
          </div>
        </section>

        <section className="flex gap-4 p-4 justify-between">
          <div className="md:flex gap-4">
            <h1>Idadi:</h1>
            <input
              type="number"
              value={formInput.idadi}
              onChange={(e) =>
                setFormInput({ ...formInput, idadi: e.target.value })
              }
              className="md:bg-sky-50 pl-2 outline-none w-20"
            />
          </div>

          <div className="md:flex gap-4">
            <h1>Tshs:</h1>
            <input
              type="number"
              value={formInput.tshs}
              onChange={(e) =>
                setFormInput({ ...formInput, tshs: e.target.value })
              }
              className="md:bg-sky-50 pl-2 outline-none"
            />
          </div>
        </section>

        <div className="mx-auto">
          {status ? (
            <h1 className="text-green-700 text-md font-bold">
              Data Saved Successfully....
            </h1>
          ) : (
            <h1 className="text-red-700 text-md font-bold">
              **Please Fill All Data Correctly**
            </h1>
          )}
        </div>

        <div className="flex w-full justify-between">
          <button
            className="mt-8 mx-auto bg-green-700 p-2 font-bold rounded-sm w-48 text-white"
            type="submit"
          >
            Submit
          </button>

          <div className="flex mt-8">
            <h1 className="px-4 py-1 text-lg font-bold">Jumla:</h1>
            <div className="bg-sky-100 font-bold px-4 py-1 text-lg">
              {jumla}
            </div>
          </div>
        </div>
      </form>
    </section>
  );
};

export default Products;