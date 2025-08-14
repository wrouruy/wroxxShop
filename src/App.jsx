import ProductsContainer from './components/ProductsContainer/ProductsContainer'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import HomePage from './components/HomePage/HomePage'

export default function App() {
    return (
        <div>
            <Header />
            <HomePage />
            <ProductsContainer />
            <Footer />
        </div>
    )
}
