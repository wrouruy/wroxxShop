import GithubImg from '../../images/github.png'
import GmailImg from '../../images/gmail.png'
import TelegramImg from '../../images/telegram.png'
import './Footer.css'

export default function Footer() {
    return (
        <footer className='Footer-root'>
            <div className="column">
                <h2>WroxxStore</h2>
                <p>This website is not a real online store, and the author is not trying to make money from brands. Everything was created for the purpose of practice and learning programming. <br/>Thank you for your attention!</p>
                <h2>Contact:</h2>
                <div className="row">
                    <a href="https://github.com/wrouruy"><img src={GithubImg} /></a>
                    <a href="https://t.me/wrouruy"><img src={TelegramImg} /></a>
                    <a href="mailto:wroyruy@gmail.com"><img src={GmailImg} /></a>
                </div>
            </div>
            <div className='bottomFooter'>
                <div className="column">
                    <h2>Parthners:</h2>
                    <ul>
                        <li>NaN</li>
                        <li>false</li>
                        <li>null</li>
                        <li>undefined</li>
                        <li>TypeError</li>
                    </ul>
                </div>
                <div className="column">
                    <h2>EndPoints:</h2>
                    <ul>
                        <li>false</li>
                        <li>false</li>
                        <li>false</li>
                        <li>0.1 + 0.2 == 0.3</li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}
