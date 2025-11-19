import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import MyNav from "./components/MyNav";
import MyFooter from "./components/MyFooter";
import Welcome from "./components/Welcome";
import BooksList from "./components/BooksList";
import { Container } from "react-bootstrap";
import SingleBook from "./components/SingleBook";
function App() {
  return (
    <>
      <MyNav />
      <Container>
        <Welcome />
        <BooksList />
      </Container>
      <MyFooter />
    </>
  );
}

export default App;
