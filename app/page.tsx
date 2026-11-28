const sideNavigation = [
  { name: "Hotel", icon: "home", active: true },
  { name: "Flight", icon: "aircraft-take-off" },
  { name: "Car Rental", icon: "key" },
  { name: "Tours", icon: "map" },
];

function Icon({
  name,
  className,
}: {
  name: string;
  className: string;
}) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`/img/sprite.svg#icon-${name}`} />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="container">
      {/* Here is the header */}
      <header className="header">
        <img src="/img/logo.png" alt="Trillo logo" className="logo" />
        <form action="#" className="search">
          <input
            type="text"
            className="search__input"
            placeholder="Search Hotels"
          />
          <button type="submit" className="search__button" aria-label="Search">
            <Icon name="magnifying-glass" className="search__icon" />
          </button>
        </form>

        {/* User navigation using nav tag */}
        <nav className="user-nav" aria-label="User navigation">
          <div className="user-nav__icon-box">
            <Icon name="bookmark" className="user-nav__icon" />
            <span className="user-nav__notification">7</span>
          </div>
          <div className="user-nav__icon-box">
            <Icon name="chat" className="user-nav__icon" />
            <span className="user-nav__notification">13</span>
          </div>
          <div className="user-nav__user">
            <img
              src="/img/user.jpg"
              alt="Zarab"
              className="user-nav__user-photo"
            />
            <span className="user-nav__user-name">Zarab</span>
          </div>
        </nav>
      </header>

      {/* This is the sidebar navigation */}
      <div className="content">
        <nav className="sidebar" aria-label="Main navigation">
          {/* This sidebar is an unordered list */}
          <ul className="side-nav">
            {sideNavigation.map((item) => (
              <li
                className={`side-nav__item${
                  item.active ? " side-nav__item--active" : ""
                }`}
                key={item.name}
              >
                <a href="#" className="side-nav__link">
                  <Icon name={item.icon} className="side-nav__icon" />
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
          {/* This is the footer */}
          <div className="legal">
            &copy; 2019 by Trillo. All right reserved.
          </div>
        </nav>

        <main className="hotel-view">
          {/* Here is the gallery section */}
          <div className="gallery">
            {[1, 2, 3].map((number) => (
              <figure className="gallery__item" key={number}>
                <img
                  src={`/img/hotel-${number}.jpg`}
                  alt={`Photo of hotel ${number}`}
                  className="gallery__photo"
                />
              </figure>
            ))}
          </div>

          {/* Here is the overview section */}
          <div className="overview">
            <h1 className="overview__heading">Hotel Palmals</h1>
            <div className="overview__stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Icon
                  name="star"
                  className="overview__icon-star"
                  key={star}
                />
              ))}
            </div>
            <div className="overview__location">
              <Icon
                name="location-pin"
                className="overview__icon-location"
              />
              <button type="button" className="btn-inline">
                Albufeira, Portugal
              </button>
            </div>
            <div className="overview__rating">
              <div className="overview__rating-average">8.6</div>
              <div className="overview__rating-count">429 votes</div>
            </div>
          </div>

          {/* Here is the hotel detail part */}
          <div className="detail">
            <div className="description">
              <p className="paragraph">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi
                nisi dignissimos debitis ratione sapiente saepe. Accusantium
                cumque, quas, ut corporis incidunt deserunt quae architecto
                voluptate.
              </p>
              <p className="paragraph">
                Accusantium cumque, quas, ut corporis incidunt deserunt quae
                architecto voluptate delectus, inventore iure aliquid aliquam.
              </p>
              <ul className="list">
                {[
                  "Close to the beach",
                  "Breakfast included",
                  "Free airport shuttle",
                  "Wifi in all the rooms",
                  "Air conditioning and heating",
                  "Pets allowed",
                  "We speak all languages",
                  "Perfect for families",
                ].map((item) => (
                  <li className="list__item" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="recommend">
                <p className="recommend__count">
                  Mou and some other friends recommed this hotel.
                </p>
                <div className="recommend__friends">
                  {[3, 4, 5, 6].map((number) => (
                    <img
                      src={`/img/user-${number}.jpg`}
                      alt={`Friend ${number - 2}`}
                      className="recommend__photo"
                      key={number}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="user-reviews">
              <figure className="review">
                <blockquote className="review__text">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
                  doloremque architecto dicta animi, totam, itaque officia ex.
                </blockquote>
                <figcaption className="review__user">
                  <img src="/img/user-1.jpg" alt="" className="review__photo" />
                  <div className="review__user-box">
                    <p className="review__user-name">Muhtasim Musfiq</p>
                    <p className="review__user-date">Feb 3rd, 2019</p>
                  </div>
                  <div className="review__user-rating">7.8</div>
                </figcaption>
              </figure>
              <figure className="review">
                <blockquote className="review__text">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
                  doloremque architecto dicta animi.
                </blockquote>
                <figcaption className="review__user">
                  <img src="/img/user-2.jpg" alt="" className="review__photo" />
                  <div className="review__user-box">
                    <p className="review__user-name">Maimuna Haque</p>
                    <p className="review__user-date">Feb 14th, 2019</p>
                  </div>
                  <div className="review__user-rating">8.3</div>
                </figcaption>
              </figure>
              <button type="button" className="btn-inline">
                Show all <span>&rarr;</span>
              </button>
            </div>
          </div>

          {/* This is the action section */}
          <div className="cta">
            <h2 className="cta__book-now">
              Good news! We have 4 free rooms for your selected dates!
            </h2>
            <button type="button" className="btn">
              <span className="btn__visible">Book Now</span>
              <span className="btn__invisible">Only 4 rooms left</span>
            </button>
          </div>
        </main>
      </div>
      {/* ------------------------------------------ */}
    </div>
  );
}
