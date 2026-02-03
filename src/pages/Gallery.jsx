import { Container } from "react-bootstrap";
import { useRef } from "react";
import "../styles/Gallery.css";

export default function Gallery() {
  const images = [
    "/gallery1.jpg",
    "/gallery2.jpg",
    "/gallery3.jpg",
    "/gallery4.jpg",
    "/gallery5.jpg",
    "/gallery6.jpg",
  ];

  const scrollRef = useRef(null);

  // Mouse wheel → horizontal scroll
  const handleWheel = (e) => {
    e.preventDefault();
    scrollRef.current.scrollLeft += e.deltaY;
  };

  return (
    <section className="gallery-section">
      <Container>
        <h2 className="section-title">Our Beautiful Moments</h2>

        <div
          className="gallery-scroll"
          ref={scrollRef}
          onWheel={handleWheel}
        >
          {images.map((img, index) => (
            <div className="gallery-card" key={index}>
              <img src={img} alt={`moment-${index}`} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
