import { useEffect, useRef } from 'react';
import useUserInfo from '../../UserInfo'
import SelfAdImg from '../../images/selfAd.png'
import './HomePage.css'

export default function HomePage() {
    const { username } = useUserInfo();
    const greetAnimationRef = useRef();
    const hasAnimated = useRef(false);

    function greetTime(hoursNum){
        if(hoursNum >= 6 && hoursNum <= 12)
            return 'Good morning';
        else if(hoursNum >= 13 && hoursNum <= 17)
            return 'Good afternoon';
        else if(hoursNum >= 18 && hoursNum <= 20)
            return 'Good evening';
        else if(hoursNum >= 21 && hoursNum <= 5)
            return 'Good night';
        else return 'Hello'
    }

    useEffect(() => {
        if (hasAnimated.current) return;
        hasAnimated.current = true; 

        window.particlesJS('particles-js', {
        particles: {
            number: { value: 80 },
            color: { value: '#ffffff'},
            shape: { type: 'circle' },
            opacity: { value: 0.5 },
            size: { value: 3 },
            move: { enable: true, speed: 2 }
        }
        });
        `${greetTime(new Date().getHours())}, ${username}!`.split('').forEach((letter, i) => setTimeout(() => greetAnimationRef.current.innerText += letter, 60 * i))
    }, []);
    
    return (
        <div className="HomePage-root">
            <div id="particles-js">
                <pre ref={greetAnimationRef}></pre>
            </div>
            <div className='selfAd-HomePage'>
                <div className="row inner-SelfAd" style={{width: '100%', justifyContent: 'space-between'}}>
                    <div className="column">
                        <h2>Start shopping at <span className='underline'>WroxxShop</span> today!</h2>
                        <p>We don't have a customer base! I don't have any ideas for the text. Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum atque esse odit facilis, similique adipisci voluptatem, consequuntur doloribus quidem, laudantium porro quo. Cumque nulla ipsa, laboriosam saepe quidem rerum qui non numquam et dolor nemo expedita?</p>
                    </div>
                    <div className="column">
                        <h2>We do not promise you:</h2>
                        <ul>
                            <li>Low prices</li>
                            <li>Fast delivery</li>
                            <li>Wide range of products</li>
                            <li>Discounts and promotions</li>
                            <li>Free shipping</li>
                        </ul>
                    </div>
                    <div style={{ display: 'flex', height: '200px', alignItems: 'center' }}>
                        <img src={SelfAdImg} />
                    </div>
                </div>
            </div>
        </div>
    )
}
