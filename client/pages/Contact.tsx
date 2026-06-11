import Layout from "@/components/Layout";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "",
    interest: "",
    message: "",
  });

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((s) => ({ ...s, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // placeholder behaviour — integrate your API here
    console.log("contact submit", form);
    alert("Thanks — message captured (demo).");
  }

  return (
    <Layout>
      <div className="relative overflow-hidden" style={{ backgroundColor: "#170020" }}>
        <div className="relative w-full h-[280px] md:h-[360px] lg:h-[420px]">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/87e514e41e5c0efd936f2fe2b2199b9381bbd76f?width=2880"
            alt="Contact banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-end pb-10 md:pb-14">
            <div className="w-full max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20">
              <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                <div>
                  <h1 className="font-poppins font-bold text-white text-4xl md:text-5xl lg:text-[56px] leading-tight text-left">
                    Contact
                  </h1>
                </div>
                <div />
              </div>
            </div>
          </div>
        </div>

        <div className="relative max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              {
                title: "Phone",
                value: "+91 8762841197",
                icon: "📞",
              },
              {
                title: "Email",
                value: "smartbraincreations@gmail.com",
                icon: "✉️",
              },
              {
                title: "Location",
                value: "Bangalore, Karnataka, India",
                icon: "📍",
              },
              {
                title: "Business Hours",
                value: "Mon - Fri: 9:00 AM - 6:00 PM",
                icon: "⏰",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="bg-white/6 rounded-lg p-6 flex flex-col items-start gap-4 border border-white/10"
              >
                <div className="text-3xl">{c.icon}</div>
                <h4 className="font-poppins font-semibold text-white text-lg">{c.title}</h4>
                <p className="font-poppins text-white/80 text-sm">{c.value}</p>
              </div>
            ))}
          </div>

          <h2 className="font-poppins font-bold text-white text-2xl md:text-3xl text-center mb-6">Send Us a Message</h2>
          <p className="font-poppins text-white/70 text-center mb-8">Fill out the form below and we'll get back to you as soon as possible</p>

          <form onSubmit={submit} className="bg-white/6 rounded-lg p-8 border border-white/10 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">First Name*</label>
                <input value={form.firstName} onChange={(e) => update("firstName", e.target.value)} placeholder="Enter your First Name" className="w-full rounded-md p-3 bg-white/90 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Last Name*</label>
                <input value={form.lastName} onChange={(e) => update("lastName", e.target.value)} placeholder="Enter your Last Name" className="w-full rounded-md p-3 bg-white/90 text-sm" />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-white mb-2">Email Address*</label>
              <input value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="Enter your Email Address" className="w-full rounded-md p-3 bg-white/90 text-sm" />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-white mb-2">Phone Number*</label>
              <input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="Enter Phone number" className="w-full rounded-md p-3 bg-white/90 text-sm" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Your Role*</label>
                <select value={form.role} onChange={(e) => update("role", e.target.value)} className="w-full rounded-md p-3 bg-white/90 text-sm">
                  <option value="">Select your role</option>
                  <option>Student</option>
                  <option>Teacher</option>
                  <option>School Admin</option>
                  <option>Partner</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-2">Area of interest*</label>
                <select value={form.interest} onChange={(e) => update("interest", e.target.value)} className="w-full rounded-md p-3 bg-white/90 text-sm">
                  <option value="">Select your primary interest</option>
                  <option>Game Development</option>
                  <option>Educational Programs</option>
                  <option>Internships</option>
                  <option>Partnerships</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-white mb-2">Message*</label>
              <textarea value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Tell us about your requirements, questions, or how we can help your school..." className="w-full rounded-md p-4 bg-white/90 text-sm h-36" />
            </div>

            <div className="flex justify-end">
              <button type="submit" className="px-6 py-3 bg-[#5F117C] text-white rounded-md font-semibold">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
