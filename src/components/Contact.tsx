import { email } from "../data/profile";
import { ArrowUp, Mail } from "lucide-react";
export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Get in touch<span>.</span>
        </h2>
        <a className="btn solid" href={"mailto:" + email}>
          <Mail />
          {email}
        </a>
        <div className="flex justify-between mt-16">
          <small>© {new Date().getFullYear()} Anir Chanda</small>
          <a href="#home" className="flex gap-2">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
