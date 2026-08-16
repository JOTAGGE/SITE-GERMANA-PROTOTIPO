import { Quote } from "lucide-react";
export default function TestimonialCard({ item }: { item: any }) {
  return (
    <article className="testimonial-card">
      <Quote size={27}/>
      <p>“{item.quote}”</p>
      <footer><strong>{item.name}</strong><span>{item.context}</span></footer>
    </article>
  );
}