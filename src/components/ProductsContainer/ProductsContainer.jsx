import { useEffect, useState } from 'react';
import ProductItem from '../ProductItem/ProductItem';
import './ProductsContainer.css'

export default function ProductsContainer() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  function getData(category = 'all'){
    fetch('http://localhost:5500/goods/' + category)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }

  useEffect(() => {
    fetch('http://localhost:5500/goods/all')
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className='ProductsContainer-root'>
      <div className="column">
        <div className="row" style={{gap: '20px', alignItems: 'center'}}>
          <div className="row" style={{gap: '10px'}}>
            <label><i className="fa-solid fa-list"></i> Category:</label>
            <select id="category" onInput={() => getData(category.value)}>
              <option value="all">All</option>
              <option value="components_pc">Components PC</option>
              <option value="laptops">Laptops</option>
              <option value="computers">Computers</option>
            </select>
          </div>

          <p style={{ height: '25px', border: '1px solid rgba(0, 0, 0, 0.4)' }}></p>
          <button type='button' className='reloadBtn' onClick={() => getData(category.value)}><i className="fa-solid fa-rotate-right"></i> Reload</button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className='container'>
            {data.map((el) => (
              <ProductItem key={el.rowid} title={el.title} img={el.img} price={el.price} stars={el.stars}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
