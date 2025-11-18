import { useState, useEffect } from "react";
import { Form, Button, Card, Row, Col, Badge } from "react-bootstrap";

interface Smartwatch {
  id: number;
  marka: string;
  modell: string;
  ar: number;
  uzemido_nap: number;
  vizallo: boolean;
  color: "black" | "white" | "red";
}

export function SmartwatchesPage() {
  const [watches, setWatches] = useState<Smartwatch[]>([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState<"az" | "za">("az");

  const [form, setForm] = useState({
    marka: "",
    modell: "",
    ar: 0,
    uzemido_nap: 0,
    vizallo: false,
    color: "black" as "black" | "white" | "red",
  });

  const fetchWatches = () => {
    fetch("http://localhost:3000/smartwatches")
      .then((res) => res.json())
      .then((data) => setWatches(data))
      .catch(console.log);
  };

  useEffect(fetchWatches, []);

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleAdd = async () => {
    await fetch("http://localhost:3000/smartwatches", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    fetchWatches();
    setForm({ marka: "", modell: "", ar: 0, uzemido_nap: 0, vizallo: false, color: "black" });
  };

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:3000/smartwatches/${id}`, { method: "DELETE" });
    fetchWatches();
  };

  // 🔍 KERESÉS
  const filtered = watches.filter((w) =>
    `${w.marka} ${w.modell}`.toLowerCase().includes(search.toLowerCase())
  );

  // 🔽🔼 RENDEZÉS (A-Z / Z-A)
  const sorted = [...filtered].sort((a, b) => {
    const nameA = `${a.marka} ${a.modell}`.toLowerCase();
    const nameB = `${b.marka} ${b.modell}`.toLowerCase();
    return sortOrder === "az" ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
  });

  return (
    <>
      <h2>Okosórák</h2>

      {/* Keresés és rendezés */}
      <Card className="p-3 mb-4">
        <Form className="d-flex gap-3">
          <Form.Control
            placeholder="Keresés márka vagy modell alapján…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Form.Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value as any)}>
            <option value="az">A-Z</option>
            <option value="za">Z-A</option>
          </Form.Select>
        </Form>
      </Card>

      {/* Új óra felvétele */}
      <Card className="p-3 mb-4">
        <Form className="d-flex flex-column gap-2">
          <Form.Control name="marka" placeholder="Márka" value={form.marka} onChange={handleChange} />
          <Form.Control name="modell" placeholder="Modell" value={form.modell} onChange={handleChange} />
          <Form.Control name="ar" type="number" placeholder="Ár" value={form.ar} onChange={handleChange} />
          <Form.Control name="uzemido_nap" type="number" placeholder="Üzemidő nap" value={form.uzemido_nap} onChange={handleChange} />
          <Form.Check type="checkbox" label="Vízálló" name="vizallo" checked={form.vizallo} onChange={handleChange} />

          <Form.Select name="color" value={form.color} onChange={handleChange}>
            <option value="black">Fekete</option>
            <option value="white">Fehér</option>
            <option value="red">Piros</option>
          </Form.Select>

          <Button onClick={handleAdd}>Hozzáadás</Button>
        </Form>
      </Card>

      {/* Lista */}
      <Row xs={1} md={2} className="g-3">
        {sorted.map((w) => (
          <Col key={w.id}>
            <Card border={w.color === "red" ? "danger" : w.color === "white" ? "light" : "dark"}>
              <Card.Body>
                <Card.Title>
                  {w.marka} {w.modell}
                </Card.Title>
                <Card.Text>{w.ar} Ft</Card.Text>
                <Card.Text>Üzemidő: {w.uzemido_nap} nap</Card.Text>
                <Badge bg={w.vizallo ? "success" : "secondary"}>
                  {w.vizallo ? "💧 Vízálló" : "🚫 Nem vízálló"}
                </Badge>
              </Card.Body>
              <Card.Footer>
                <Button variant="danger" onClick={() => handleDelete(w.id)}>
                  Törlés
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}
