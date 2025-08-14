import './Header.css'

export default function Header() {
    return (
        <header className='Header-root'>
            <i className="fa-solid fa-bars"></i>
            <div className='row'><input type="text" placeholder="I'm Search..."/> <button className='searchBtn'>Search</button></div>
            <div className="row" style={{ gap: '20px' }}>
                <i className="fa-solid fa-user userBtn-Header"></i>
                <i className="fa-solid fa-cart-shopping cartBtn-Header"></i>
            </div>
        </header>
    )
}
