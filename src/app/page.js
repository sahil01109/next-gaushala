import CTASection from '@/components/CTASection';
import Sliders from '@/components/sliders';
export default function Home() {
  return (
 <> 
  <Sliders/>
      <CTASection />
  <section className="whatwedo-section">
    <h2 className="whatwedo-title">
      <span className="about-icon">✦</span>
      What We Do
      <span className="about-icon">✦</span>
    </h2>
    <div id="whatWeDoCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
      <div className="carousel-inner">

        <div className="carousel-item active">
          <div className="whatwedo-card">
            <img src="/img/medical.jpg" className="whatwedo-img" alt="Medical Facility"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Medical Facility</h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>
                We have doctors available 24/7, providing comprehensive medical facilities. We maintain ample stocks of
                necessary medicines and vaccinations. Our services extend to both essential and emergency care for all
                cows.
              </p>

            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="whatwedo-card">
            <img src="/img/milkdistribution.jpg" className="whatwedo-img" alt="Free Milk Distribution"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Milk Distribution</h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>
                Small quantity of Milk produced in our gaushala is freely distributed to saints, gausewaks, ashrams and
                in charitable hospitals . We do not engage in the commercial sale of milk or milk
                products.
              </p>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="whatwedo-card">
            <img src="/img/protection.jpeg" className="whatwedo-img" alt="Protection Drive"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Protection Drive</h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>
                We continuously run protection drives where we bring all stray/desi mother cows & bulls to our gaushala.
                We take care of destitute gauvansh. We started with 11 cows in the year 2011 and now serve thousands.
              </p>
            </div>
          </div>
        </div>
        <div className="carousel-item">
          <div className="whatwedo-card">
            <img src="/img/b&ofertilizer.jpg" className="whatwedo-img" alt="Protection Drive"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Bio & organic fertilizer unit </h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>
                We continuously run protection drives where we bring all stray/desi mother cows & bulls to our gaushala.
                We take care of destitute gauvansh. We started with 11 cows in the year 2011 and now serve thousands.
              </p>

            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="whatwedo-card">
            <img src="/img/farming.jpg" className="whatwedo-img" alt="Protection Drive"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Organic Farming </h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>
                We continuously run protection drives where we bring all stray/desi mother cows & bulls to our gaushala.
                We take care of destitute gauvansh. We started with 11 cows in the year 2011 and now serve thousands.
              </p>
              <a href="#" className="whatwedo-readmore"> Check or buy <span>&rarr;</span></a>
            </div>
          </div>
        </div>

      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#whatWeDoCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#whatWeDoCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
  </section>
  <section className="sewa-section">
    <h2 className="sewa-title">
      <span className="about-icon">✦</span>
      Book Your Sewa
      <span className="about-icon">✦</span>
    </h2>
    <p className="sewa-subtitle">
      Spreading kindness through gaudaan, food distribution, pooja, and many more.
    </p>
    <div id="sewaCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
      <div className="carousel-inner">

        <div className="carousel-item active">
          <div className="whatwedo-card">
            <img src="/img/48.jpg" className="whatwedo-img" alt="Feed Mother Cow"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Feed Mother Cow</h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>Once a cow grows old and stop giving milk, their owners disown them because they are of no use to them.
                Thousands suffer.</p>
              <a href="donations.html" className="whatwedo-readmore">Add Items To Donate <span>&#8595;</span></a>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="whatwedo-card">
            <img src="/img/resource/tretment.jpg" className="whatwedo-img" alt="Medical Help"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Medical Help</h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>Once a cow grows old and stop giving milk, their owner disown them because they are of no use to them.
              </p>
              <a href="donations.html" className="whatwedo-readmore">Add Items To Donate <span>&#8595;</span></a>
            </div>
          </div>
        </div>


        <div className="carousel-item">
          <div className="whatwedo-card">
            <img src="/img/yagya.jpg" className="whatwedo-img" alt="Yagya / Pooja / Food Distribution"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Yagya / Pooja / Food Distribution</h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>Yagya is performed to invoke Gods for their blessings and to seek a peaceful and healthy life.</p>
              <a href="donations.html" className="whatwedo-readmore">Click For Performing Pooja <span>&#8595;</span></a>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <div className="whatwedo-card">
            <img src="/img/food-distribution.jpg" className="whatwedo-img" alt="Food For Under Privileged"/>
            <div className="whatwedo-content">
              <h3 className="whatwedo-heading">Food For Under Privileged</h3>
              <div className="whatwedo-divider"><span>✦</span> <span>✦</span> <span>✦</span></div>
              <p>No one should stay tough without food. With your support, Krishnayan spreads love and happiness through
                its free food distribution.</p>
              <a href="donations.html" className="whatwedo-readmore">Food Distribution <span>&#8595;</span></a>
            </div>
          </div>
        </div>

      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#sewaCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#sewaCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
  </section>
 </>
  );
}
