import React, { useState, useContext } from 'react'
import { TermekContext } from '../../contexts/TermekContext';

export default function TermekUrlap() {
    const { addTermek } = useContext(TermekContext);
    const [termekAdat, setTermekAdat] = useState({
        id: "",
        title: "",
        price: "",
        description: "",
        category: "",
        image: ""
    });





    function mezotValt(event) {
        const kulcs = event.target.id;
        const ertek = event.target.value;
        setTermekAdat({ ...termekAdat, [kulcs]: ertek });
    }




    function kuldes(event) {
        event.preventDefault()
        addTermek(termekAdat);
        setTermekAdat({
            id: "",
            title: "",
            price: "",
            description: "",
            category: "",
            image: ""
        });
    }
    return (
        <div style={{ width: "50%", margin: "auto" }}>
            <form onSubmit={kuldes}>
                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="id"
                        value={termekAdat.id}
                        onChange={mezotValt}
                        placeholder="ID"
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="title"
                        value={termekAdat.title}
                        onChange={mezotValt}
                        placeholder="Név"
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="number"
                        className="form-control"
                        id="price"
                        value={termekAdat.price}
                        onChange={mezotValt}
                        placeholder="Ár"
                    />
                </div>

                <div className="mb-3">
                    <input
                        type="textarea"
                        className="form-control"
                        id="description"
                        value={termekAdat.description}
                        onChange={mezotValt}
                        placeholder="Leírás"
                    />
                </div>

                <div className="mb-3">
                    <select
                        id="category"
                        className="form-select"
                        value={termekAdat.category}
                        onChange={mezotValt}
                    >
                        <option value="">-- Válassz kategóriát --</option>
                        <option value="electronics">Elektronikai cuccok</option>
                        <option value="jewelery">Ékszerek</option>
                        <option value="men clothing">Férfi ruházat</option>
                        <option value="women clothing">Női ruházat</option>
                    </select>


                </div>

                <div className="mb-3">
                    <input
                        type="text"
                        className="form-control"
                        id="image"
                        value={termekAdat.image}
                        onChange={mezotValt}
                        placeholder="Image URL"
                    />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}
