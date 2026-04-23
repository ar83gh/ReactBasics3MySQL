import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

import jedzenie1 from './assets/jedzenie1.png'
import jedzenie2 from './assets/jedzenie2.png'
import jedzenie3 from './assets/jedzenie3.png'
import kwiat1 from './assets/kwiat1.png'
import kwiat2 from './assets/kwiat2.jpeg'
import lampa1 from './assets/lampaBiur1.png'
import lampa2 from './assets/lampaBiur2.png'
import lampa3 from './assets/lampaProd1.png'
import kot1 from './assets/kot1.png'
import pies1 from './assets/pies1.png'
import kaczka1 from './assets/kaczka1.png'


function App() {

  const [obiekty,setObiekty] = useState(
    [
      {id: 1, kategoria: "jedzenie", zdjecie: jedzenie1, data: "14012025", miejsce: "Restauracja Brooklyn", ocena: 15},
      {id: 2, kategoria: "jedzenie", zdjecie: jedzenie2, data: "03032025", miejsce: "Bistro Smacznego", ocena: 5},
      {id: 3, kategoria: "jedzenie", zdjecie: jedzenie3, data: "25022025", miejsce: "Food Truck Park", ocena: 19},

      {id: 4, kategoria: "kwiaty", zdjecie: kwiat1, data: "11042025", miejsce: "Park miejski", ocena: 113},
      {id: 5, kategoria: "kwiaty", zdjecie: kwiat2, data: "29012025", miejsce: "Ogród botaniczny", ocena: -20},

      {id: 6, kategoria: "lampy", zdjecie: lampa1, data: "08022025", miejsce: "IKEA", ocena: 10},
      {id: 7, kategoria: "lampy", zdjecie: lampa2, data: "30032025", miejsce: "Salon oświetlenia Lux", ocena: 105},
      {id: 8, kategoria: "lampy", zdjecie: lampa3, data: "21012025", miejsce: "Targi wnętrzarskie", ocena: 150},

        {id: 9, kategoria: "zwierzeta", zdjecie: kot1, data: "25092005", miejsce: "Łódź", ocena: -5},
        {id: 10, kategoria: "zwierzeta", zdjecie: pies1, data: "03122015", miejsce: "Warszawa", ocena: 1},
        {id: 11, kategoria: "zwierzeta", zdjecie: kaczka1, data: "10062023", miejsce: "Białystok", ocena: -23}
    ]
  )

  const [jedzenie, setJedzenie] = useState(false);
  const [kwiat, setKwiat] = useState(false);

  const [wybor, setWybor] = useState("");

  const filtrowaneWyniki = obiekty.filter(obiekt => {

      if(jedzenie && obiekt.kategoria === "jedzenie") return true;
      if(kwiat && obiekt.kategoria === "kwiaty") return true;

      if(wybor === "lampa" && obiekt.kategoria === "lampy") return true;
      if(wybor === "zwierzeta" && obiekt.kategoria === "zwierzeta") return true;

      if (!jedzenie && !kwiat && wybor !== "lampa") return true;

      return false;
})

    const voteUp = (id) => {
        setObiekty(
            obiekty.map(obiekt => {
                if(obiekt.id === id){
                    return {...obiekt, ocena: obiekt.ocena + 1};
                }
                return obiekt;
            })
            )
    }

    const voteDown = (id) => {
        setObiekty(
            obiekty.map(obiekt => {
                if(obiekt.id === id){
                    return {...obiekt, ocena: obiekt.ocena - 1}
                }
                return obiekt;
            })
        )
    }


    const usunKarte = (id) => {
      setObiekty(obiekty.filter(obiekt => obiekt.id !== id));
    }


    const [bufor, setBufor] = useState([]);
    const [doBufora, setDoBufora] = useState("")

    const dodajDoBufora = (e) => {
        e.preventDefault();

        setBufor([...bufor,doBufora]);
    }

    const [opinia, setOpinia] = useState("");
    const [osoba, setOsoba] = useState("");
    const [email, setEmail] = useState("");

    const [opinie, setOpinie] = useState([]);
    const [osoby, setOsoby] = useState([]);
    const [emails, setEmails] = useState([]);

    const dodajOpinie = async (e) => {
        e.preventDefault();

        /* ------ DLA BACKEND ------ */
        const dane = {
            osoba, email, opinia
        };

        try {

            const res = await fetch("http://localhost:3000/opinie", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(dane)
            });

            const data = await res.text();
            console.log(data);

            // ------ zapis lokalny (na stronie) ------
            setOpinie([...opinie, opinia]);
            setOsoby([...osoby, osoba]);
            setEmails([...emails, email]);

            setOpinia("");
            setOsoba("");
            setEmail("");
            // ------ zapis lokalny (na stronie) ---end---

        } catch (err) {
            console.error(err)
        }
    };

    const skasujOpinie = (id) => {

        setOpinie(opinie.filter((_,opinia) => opinia !== id));
        setOsoby(osoby.filter((_,osoba) => osoba !== id));
        setEmails(emails.filter((_,email) => email !== id));
    }


  return (
    <>
      <div className="container mt-5">

      <div>
        <form>
          <div className="form-switch">
            <label>
              <input
                  className="form-check-input"
                  type="checkbox"
                  checked={jedzenie}
                  onChange={(e) => setJedzenie(e.target.checked)}
              /> jedzenie
            </label>
          </div>

          <div className="form-switch">
            <label>
              <input
                  className="form-check-input"
                  type="checkbox"
                  checked={kwiat}
                  onChange={(e) => setKwiat(e.target.checked)}
              /> kwiaty
            </label>
          </div>

          <div>
            <label>
              <input
                  className="form-check-input"
                  type="radio"
                  value="lampa"
                  checked={wybor === "lampa"}
                  onChange={(e) => setWybor(e.target.value)}
              /> lampy
            </label>
          </div>

            <div>
                <label>
                    <input
                        className="form-check-input"
                        type="radio"
                        value="zwierzeta"
                        checked={wybor === "zwierzeta"}
                        onChange={(e) => setWybor(e.target.value)}
                    />
                </label> zwierzęta
            </div>
        </form>
      </div>

        <div className="row">
          {
            filtrowaneWyniki.map((obiekt,id) => (
                <div className="card col-6 col-md-4 col-sm-3 m-2" style={{width: '300px'}} key={id}>
                  <div className="card-heading">Heading</div>
                  <div className="card-body" style={{width: '300px'}}>
                    <img src={obiekt.zdjecie} alt="zdjecie" style={{width: '240px'}}/>
                  </div>
                  <div className="card-footer row" style={{height: '120px'}}>
                      <div className="col"><button className="btn btn-success" onClick={()=>voteUp(obiekt.id)}>W góre</button></div>
                      <div className="col"><button className="btn btn-warning" onClick={()=>voteDown(obiekt.id)}>W dół</button></div>
                      <div className="col"><button className="btn btn-danger" onClick={()=>usunKarte(obiekt.id)}>Usuń kartę</button></div>
                      <div className="col d-flex justify-content-end font-monospace fw-bold">{obiekt.ocena}</div>
                  </div>
                </div>
            ))
          }
        </div>


        <div className="d-flex">
            <form onSubmit={dodajOpinie}>
                <div>
                    <label>
                        <input
                            className="form-text m-3" placeholder="imię i nazwisko"
                            type="text"
                            value={osoba}
                            onChange={(e) => setOsoba(e.target.value)}
                        />
                    </label>
                </div>

                <div>
                    <label>
                        <input
                            className="form-text m-3" placeholder="adres email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </label>
                </div>

                <div>
                    <label className="form-label">
                    <textarea
                        className="form-textarea m-3" placeholder="Podaj swoją opinie..."
                        rows="10"
                        cols="60"
                        value={opinia}
                        onChange={(e) => setOpinia(e.target.value)}
                    />
                    </label>
                </div>

                <div>
                    <button type="submit">Wyślij opinię</button>
                </div>
            </form>
        </div>

          <div>
              {
                  opinie.map((opinia,opiniaIndex) => (
                      <div key={opiniaIndex} className="m-2">{opinia}
                          <div>{osoby[opiniaIndex]}</div>
                          <div>{emails[opiniaIndex]}</div>

                          {opinia !== ""
                              ?
                              <div>
                              <button onClick={()=>skasujOpinie(opiniaIndex)}>Skasuj</button>
                              </div>
                              :
                              ""
                          }
                      </div>
                  ))
              }
          </div>

          <div className="mt-5">
              <form onSubmit={dodajDoBufora}>
                  <select
                      onChange={(e) => setDoBufora(e.target.value)}
                  >
                      {
                          obiekty.map(obiekt => (

                              <option key={obiekt.id}
                                      value={
                                          obiekt.kategoria+" "+
                                          obiekt.zdjecie+" "+
                                          obiekt.data+" "+
                                          obiekt.miejsce+" "+
                                          obiekt.ocena
                                      }
                              >
                                  {obiekt.kategoria} {obiekt.data} {obiekt.miejsce}</option>
                          ))
                      }
                  </select>
                  <button type="submit" className="m-3">Dodaj do bufora</button>
              </form>
          </div>

          <div>
              {bufor.length > 0 ? <p>W buforze</p> : ""}
              {
                  bufor.map(obiektBufora => (
                      <div key={obiektBufora}>{obiektBufora}</div>
                  ))
              }
          </div>
      </div>
    </>
  )
}

export default App
