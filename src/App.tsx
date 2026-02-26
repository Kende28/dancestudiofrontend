import { useEffect, useState } from "react";
import { Button, Card, Container, Nav, Row } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

interface Course {
  id: number;
  name: string;
  length: number;
  type: string;
  instructor: string;
}

function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [error, setError] = useState("");
  const [applyStatus, setApplyStatus] = useState({});

  const fetchCourses = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/courses");
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      setError(`Hiba történt a kurzusok letöltés közben: ${err}`);
    }
  };

  const handleApply = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:3000/api/courses/${id}/apply`, {
        method: "POST",
      });
      if (res.ok) {
        setApplyStatus((prev) => ({
          ...prev,
          [id]: "Sikeres jelentkezés!",
        }));
      } else {
        setApplyStatus((prev) => ({
          ...prev,
          [id]: "Hibás jelentkezés!",
        }));
      }
    } catch (err) {
      setError(`Hiba történt a kurzusra jelentkezés közben: ${err}`);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const getTypeImage = (type) => {
    switch (type) {
      case "solo":
        return "./images/solo.svg";
      case "partner":
        return "./images/partner.svg";
      case "group":
        return "./images/group.svg";
      default:
        return "";
    }
  };

  return (
    <>
      <header>
        <h1 className="mb-4">Petrik Táncstúdió</h1>
        <Nav>
          <Nav.Link href="#foot">Elérhetőség</Nav.Link>
          <Nav.Link href="https://petrik.hu" target="_blank">
            Petrik honlap
          </Nav.Link>
        </Nav>
      </header>
      <main>
        <Container fluid className="my-4">
          <Row xs={1} md={2} xl={3} className="g-4">
            {courses.map((course) => (
              <Card key={course.id}>
                <Card.Body>
                  <h2>{course.name}</h2>
                  <p>Hossz: {course.length} perc</p>
                  <p>Tánctanár: {course.instructor}</p>
                </Card.Body>
                <Card.Img
                  variant="bottom"
                  className="img-fluid mb-2 ml-2"
                  src={getTypeImage(course.type)}
                  alt={course.type}
                />
                <Button onClick={() => handleApply(course.id)}>
                  Jelentkezés
                </Button>
                {applyStatus[course.id] && (
                  <p className="mt-2">{applyStatus[course.id]}</p>
                )}
              </Card>
            ))}
          </Row>
        </Container>
      </main>
      <footer id="foot">
        <p>Cím: 1440 Budapest, Ady Endre utca 2-4. </p>
        <p>Telefon: +36 40 123 4567 </p>
        <p>Készítette: Yamakawa Kende </p>
      </footer>
    </>
  );
}

export default App;
