import PageHero from "@/components/shared/PageHero";

const channels = [{ title: "Telegram Community", description: "Connect with the Farm Chain community and follow discussions.", href: "https://t.me/fmcchain" }, { title: "X (Twitter)", description: "Follow official announcements and network updates.", href: "https://x.com/Farm_Chain_" }, { title: "GitHub", description: "Explore repositories and report technical issues through GitHub.", href: "https://github.com/farmlabspltd" }, { title: "Facebook", description: "Follow Farm Chain news and community updates.", href: "https://www.facebook.com/fmcchain" }, { title: "Instagram", description: "Stay connected with Farm Chain.", href: "https://www.instagram.com/farm_chain/" }];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Farm Chain" subtitle="Connect with the Farm Chain team through our official community and developer channels." />
      <section className="py-5"><div className="container">
        <h2>Get in Touch</h2><p>Choose the appropriate official channel to connect with the Farm Chain community or explore technical resources.</p>
        <div className="row g-4 mt-3">{channels.map((item) => <div className="col-md-6 col-lg-4" key={item.title}><div className="p-4 h-100 border rounded"><h3>{item.title}</h3><p>{item.description}</p><a href={item.href} target="_blank" rel="noopener noreferrer">Visit Channel ↗</a></div></div>)}</div>
        <div className="p-4 border rounded mt-5"><h2>Developer Support & Documentation</h2><p>For network configuration, developer resources and technical documentation, visit the official Farm Chain documentation portal.</p><a href="https://docs.farmchain.org" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Visit Documentation ↗</a></div>
        <p className="mt-4 text-muted">Please use the relevant official channels for enquiries. Farm Chain does not currently provide a contact form on this website.</p>
      </div></section>
    </>
  );
}
