import "./App.css";

const whatsappNumber = "523330000000";
const whatsappMessage = encodeURIComponent(
  "Hola La Lonche, quiero hacer un pedido. ¿Me compartes disponibilidad?"
);
const whatsapp = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
const maps = "https://maps.google.com?q=La%20Lonche";

const lonches = [
  {
    name: "De pierna",
    description: "Pierna jugosa, verduras frescas y el sazón clásico de la casa.",
    price: "$55",
    image: "/lonche-pierna.jpg",
  },
  {
    name: "De jamón",
    description: "Jamón, queso, vegetales y aderezo para un lonche bien cumplidor.",
    price: "$55",
    image: "/lonche-jamon.jpg",
  },
  {
    name: "Panela / queso de puerco",
    description: "Preparado con panela o queso de puerco, cebolla, jitomate y chile.",
    price: "$55",
    image: "/lonche-panela.jpg",
  },
];

const specialties = [
  {
    name: "Toritos",
    description: "Tortillas doraditas con relleno antojable y salsa para acompañar.",
    price: "$55",
    image: "/toritos.jpg",
  },
  {
    name: "Sincronizada",
    description: "Jamón, queso y tortilla caliente: sencilla, rica y bien servida.",
    price: "$45",
    image: "/sincronizada.jpg",
  },
  {
    name: "Ojo alegre",
    description: "Postre fresco con mango, pepino y dulces para cerrar con antojo.",
    price: "$35",
    image: "/ojo-alegre.jpg",
  },
];

const aguas = [
  "Arroz",
  "Coco",
  "Horchata fresa",
  "Kaluha",
  "Jamaica",
  "Limón y chía",
  "Lima",
  "Tamarindo",
  "Piña con hierbabuena",
  "Guayaba",
];

function App() {
  return (
    <div className="app">
      <nav className="navbar" aria-label="Navegación principal">
        <a className="brand" href="#inicio">
          <img src="/logo.png" alt="Logo La Lonche" />
          <span>La Lonche</span>
        </a>
        <div className="nav-links">
          <a href="#lonches">Lonches</a>
          <a href="#aguas">Aguas</a>
          <a href="#pedidos">Pedidos</a>
        </div>
      </nav>

      <header className="hero" id="inicio">
        <div className="hero-badge">Menú urbano · Hecho al momento</div>
        <div className="hero-content">
          <p className="eyebrow">Lonchería / bebidas / antojos</p>
          <h1>La Lonche</h1>
          <p className="hero-copy">Lonches, aguas frescas y antojos para disfrutar.</p>
          <div className="hero-buttons">
            <a className="button primary" href="#lonches">Ver menú</a>
            <a className="button dark" href={whatsapp} target="_blank" rel="noreferrer">
              Pedir por WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-menu-card" aria-label="Resumen del menú">
          <span>Desde</span>
          <strong>$20</strong>
          <p>Aguas frescas, lonches y especialidades para llevar.</p>
        </div>
      </header>

      <main>
        <section className="section menu-section" id="lonches">
          <p className="section-label">Lonches</p>
          <h2>Los clásicos de La Lonche</h2>
          <div className="cards-grid">
            {lonches.map((item) => (
              <MenuCard key={item.name} {...item} />
            ))}
          </div>
        </section>

        <section className="section specials" id="especialidades">
          <p className="section-label">Especialidades</p>
          <h2>Antojos para completar tu pedido</h2>
          <div className="cards-grid">
            {specialties.map((item) => (
              <MenuCard key={item.name} {...item} />
            ))}
          </div>
        </section>

        <section className="section drinks" id="aguas">
          <div className="drinks-content">
            <p className="section-label">Aguas de sabor</p>
            <h2>Frescas, coloridas y bien heladas</h2>
            <div className="chips">
              {aguas.map((flavor) => (
                <span key={flavor}>{flavor}</span>
              ))}
            </div>
            <div className="price-row">
              <PricePill label="Medio litro" price="$20" />
              <PricePill label="Litro" price="$28" />
            </div>
          </div>
          <div className="image-panel aguas-panel" role="img" aria-label="Aguas frescas de sabores" />
        </section>

        <section className="section soda" id="refrescos">
          <div className="image-panel refrescos-panel" role="img" aria-label="Refrescos Coca-Cola" />
          <div>
            <p className="section-label">Refrescos</p>
            <h2>Refrescos de la familia Coca-Cola</h2>
            <div className="soda-price">
              <span>Lata</span>
              <strong>$25</strong>
            </div>
          </div>
        </section>

        <section className="orders" id="pedidos">
          <p>Prepárate para saborear lo extraordinario</p>
          <h2>Haz tu pedido y pasa por tu lonche favorito.</h2>
          <div className="hero-buttons center">
            <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">
              Pedir por WhatsApp
            </a>
            <a className="button outline" href={maps} target="_blank" rel="noreferrer">
              Ver ubicación
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <h3>La Lonche</h3>
          <p>Menú de lonches y bebidas</p>
        </div>
        <div>
          <strong>WhatsApp editable</strong>
          <a href={whatsapp} target="_blank" rel="noreferrer">333 000 0000</a>
        </div>
        <div>
          <strong>Ubicación editable</strong>
          <a href={maps} target="_blank" rel="noreferrer">Abrir mapa</a>
        </div>
      </footer>

      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Pedir por WhatsApp">
        💬
      </a>
    </div>
  );
}

function MenuCard({ name, description, price, image }) {
  return (
    <article className="menu-card">
      <div className="card-image" style={{ "--image": `url(${image})` }}>
        <span>La Lonche</span>
      </div>
      <div className="card-body">
        <h3>{name}</h3>
        <p>{description}</p>
        <strong>{price}</strong>
      </div>
    </article>
  );
}

function PricePill({ label, price }) {
  return (
    <div className="price-pill">
      <span>{label}</span>
      <strong>{price}</strong>
    </div>
  );
}

export default App;
