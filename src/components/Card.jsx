import '../Card.css'
import mobile_ilustration from '../images/illustration-sign-up-mobile.svg';
import desktop_ilustration from '../images/illustration-sign-up-desktop.svg';
import dot_img from '../images/icon-list.svg';

function Card({handleSubmit, getEmail, error}){
    return(
        <div className='card__wrapper'>
            <div className="card">
                <picture className="card__picture">
                    <source media="(min-width: 52rem)" srcSet={desktop_ilustration} />
                    <img className="card__img" src={mobile_ilustration} alt="" />
                </picture>
                <div className="card__content">
                    <h1 className="card__title">Stay updated!</h1>
                    <p className="card__paragraph">Join 60,000+ product managers receiving monthly updates on:</p>
                    <div className="card__list">
                        <div className="card__list__item">
                            <img src={dot_img} className="card__list__item__img" alt="" />
                            <p className='card__list__item__paragraph'>Product discovery and building what matters</p>
                        </div>
                        <div className="card__list__item">
                            <img src={dot_img} className="card__list__item__img" alt="" />
                            <p className='card__list__item__paragraph'>Measuring to ensure updates are a success</p>
                        </div>
                        <div className="card__list__item">
                            <img src={dot_img} className="card__list__item__img" alt="" />
                            <p className='card__list__item__paragraph'>And much more!</p>
                        </div>
                    </div>
                    <form  onSubmit={handleSubmit} className="card__form">
                        <div className='card__form__info'>
                            <p className="card__form__label">Email address</p>
                            { error && <p className='card__form__label--error'>Valid email required</p>}
                        </div>
                        <input onChange={(event) => getEmail(event.target.value)} className={`card__form__input ${error ? "card__form__input--error" : ""}`} type="text" placeholder="email@company.com"/>
                        <button type='submit'className="card__form__button">Subscribe to monthly newsletter</button>
                    </form>  
                </div>
            </div>
        </div>
    );
}

export default Card;



  

  

  

  
  

  

