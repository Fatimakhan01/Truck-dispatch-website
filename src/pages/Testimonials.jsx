import TestimonialsCard from "../components/TestimonialsCard";
const testimonials = [
  {
    name: "John Smith",
    role: "Owner Operator",
    review:
      "DispatchPro consistently finds high-paying loads and handles everything professionally. I can focus on driving without worrying about paperwork.",
  },

  {
    name: "Michael Johnson",
    role: "Fleet Owner",
    review:
      "Their dispatch team is responsive, reliable, and always available. We've increased our revenue significantly.",
  },

  {
    name: "David Wilson",
    role: "Truck Driver",
    review:
      "I've worked with several dispatch companies, and DispatchPro has been the best by far. Highly recommended!",
  },
];

const Testimonials = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="text-center mb-16">

        <p className="text-blue-700 font-semibold uppercase tracking-widest">
          Testimonials
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mt-4">
          What Our Clients Say
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mt-6">
          We take pride in helping drivers and fleet owners grow their businesses
          through reliable truck dispatch services.
        </p>

      </div>


      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {testimonials.map((testimonial, index) => (

          <TestimonialsCard
            key={index}
            name={testimonial.name}
            role={testimonial.role}
            review={testimonial.review}
          />

        ))}

      </div>

    </section>
  );
};

export default Testimonials;