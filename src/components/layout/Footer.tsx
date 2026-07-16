import Container from "./Container";
import { FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-8">
      <Container>
        <div className="flex items-center justify-between">
          <p className="text-sm text-neutral-600">
            © {new Date().getFullYear()} Urban Canvas Project
          </p>

          <a
            href="https://instagram.com/urbancanvasproject"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Urban Canvas Project Instagram"
            className="
              text-neutral-600
              transition-all
              duration-200
              hover:scale-110
              hover:text-black
            "
          >
            <FaInstagram size={20} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
