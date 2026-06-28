import { company, services } from "@/lib/site";

export function ContactForm() {
  return (
    <form action={company.emailHref} className="grid gap-4 rounded-sm border border-charcoal/10 bg-white p-5 shadow-premium sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-black text-charcoal">
          Name
          <input className="field" name="name" placeholder="Your name" required />
        </label>
        <label className="grid gap-2 text-sm font-black text-charcoal">
          Phone
          <input className="field" name="phone" placeholder="647-000-0000" required />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-black text-charcoal">
        Email
        <input className="field" name="email" type="email" placeholder="you@example.com" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-black text-charcoal">
          Property Type
          <select className="field" name="propertyType" defaultValue="">
            <option value="" disabled>Select type</option>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Builder / developer</option>
            <option>Property management</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-black text-charcoal">
          Location
          <input className="field" name="location" placeholder="City or neighbourhood" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-black text-charcoal">
        Service Needed
        <select className="field" name="service" defaultValue="">
          <option value="" disabled>Select a service</option>
          {services.map((service) => (
            <option key={service.slug}>{service.title}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-black text-charcoal">
        Project Details
        <textarea className="field min-h-36 resize-y" name="message" placeholder="Tell us about the property, scope, timing, access, and any materials you are considering." required />
      </label>
      <button className="btn-dark w-full" type="submit">Request a Quote</button>
      <p className="text-xs leading-6 text-charcoal/55">Prefer a direct conversation? Call <a className="font-black text-forest" href={company.phoneHref}>{company.phone}</a>.</p>
    </form>
  );
}
