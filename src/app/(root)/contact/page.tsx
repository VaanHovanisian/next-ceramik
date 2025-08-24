import { Container, FormContact } from "@/components";
import { Footer } from "@/components/footer";

export default function ContactPage() {
  return (
    <Container>
      <FormContact />
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d97583.89596707138!2d44.40616664732808!3d40.153492405659506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x406aa2dab8fc8b5b%3A0x3d1479ae87da526a!2z1LXWgNaH1aHVtg!5e0!3m2!1shy!2sam!4v1754410650939!5m2!1shy!2sam"
        width="100%"
        height="450"
        style={{ border: "0" }}
        loading="lazy"
      >
        {" "}
      </iframe>
    </Container>
  );
}
