import icon_succes from '../images/icon-success.svg';
import '../Popup.css'

function Popup({handleClick, email}){
    return(
        <div className='popup'>
            <div className="popup__content">
                <img className="popup__img" src={icon_succes} alt="" />
                <h1 className="popup__title">Thanks for subscribing!</h1>
                <p className="popup__paragraph">
                    A confirmation email has been sent to <span className="popup__paragraph__span">{email}</span>. 
                    Please open it and click the button inside to confirm your subscription.
                </p>
                <button onClick={handleClick} className="popup__button">Dismiss message</button>
            </div>
        </div>
    );
}

export default Popup;