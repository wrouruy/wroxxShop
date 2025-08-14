import GenStars from '../GenStars/GenStars'
import './ProductItem.css'

export default function ProductItem(props) {
  return (
    <div className='ProductItem-root'>
      <div style={{width: '100%', display: 'flex',justifyContent: 'center',backgroundColor: 'rgba(0, 0, 0, 0.05)'}}>
        <img src={`data:image/png;base64,${props.img}`}/>
      </div>
      <div className="column">
        <h1>{props.title}</h1>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div className="row">
              <button type='button'>BUY</button>
              <h3>{props.price.toFixed(2)} $</h3>
            </div>
            <GenStars amount={props.stars}/>
          </div>
      </div>
    </div>
  )
}
