import './App.css';
import Head from './component/layout/Head';
import Footer from './component/layout/Footer';
import MenuLeft from './component/layout/MenuLeft';
import Slide from './component/layout/Slide';

function App(props) {
  return (
    <div>
      <Head />
      <section>
        <div className="container">
          <div className="row">
            <div className="col-sm-3">
            <MenuLeft />
            </div>
            {props.children}
          </div>
        </div>
      </section>
      <Footer />
    </div>

  );

}

export default App;

{/* <Head />
<Slide />
<section>
  <div className="container">
    <div className="row">
      <div className="col-sm-3">
       <MenuLeft />
      </div>
      <Content />
    </div>
  </div>
</section>
<Footer /> */}