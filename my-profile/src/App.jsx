import Header from "./components/Header";
import Layout from "./components/Layout";
import PersonalInfo from "./components/PersonalInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Favorites from "./components/Favorites";
import "./App.css";

function App() {
  return (
    <Layout>
      <Header name="Mark Dave Cardenas" />

      <PersonalInfo age={24} course="BSIT - 2nd Year" />

      <Education
        elementary="Malibago Elementary School"
        jhs="Alternative Learning System"
        shs="Lutucan Integrated National High School"
        college="UST Angelicum College"
      />

      <Experience
        years={6}
        job="Assistant Cook"
        location="Sariaya, Quezon"
      />

      <Favorites
        color="Blue"
        sport="Volleyball"
        food="Dinuguan"
        subject="Math"
        motto="Wag mong problemahin ang problema, hayaan mong problema ang mamroblema sayo"
      >
        <p>Daniel Padilla</p>
        <p>Kathryn Bernardo</p>
      </Favorites>

    </Layout>
  );
}

export default App;