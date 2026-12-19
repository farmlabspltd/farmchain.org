import PageHero from "@/components/shared/PageHero";

const channels = [{ title: "X (Twitter)", description: "Follow Farm Chain for announcements and network updates.", href: "https://x.com/Farm_Chain_" }, { title: "Telegram", description: "Join the Farm Chain community.", href: "https://t.me/fmcchain" }, { title: "GitHub", description: "Explore Farm Chain repositories and development activity.", href: "https://github.com/farmlabspltd" }, { title: "Facebook", description: "Follow official Farm Chain updates on Facebook.", href: "https://www.facebook.com/fmcchain" }, { title: "Instagram", description: "Follow Farm Chain on Instagram.", href: "https://www.instagram.com/farm_chain/" }];

export default function BlogPage() {
  return (
    <>
      <PageHero title="Farm Chain News & Updates" subtitle="Official announcements, ecosystem developments and network updates from Farm Chain." />
      <section className="py-5"><div className="container">
        <h2>Latest Announcements</h2>
        <div className="p-4 border rounded mt-3"><h3>Updates Coming Soon</h3><p className="mb-0">Official Farm Chain announcements and news will be published here. Follow our official channels below for current updates.</p></div>
        <h2 className="mt-5">Follow Farm Chain</h2>
        <div className="row g-4 mt-2">{channels.map((item) => <div className="col-md-6 col-lg-4" key={item.title}><div className="p-4 h-100 border rounded"><h3>{item.title}</h3><p>{item.description}</p><a href={item.href} target="_blank" rel="noopener noreferrer">Visit Official Channel ↗</a></div></div>)}</div>
      </div></section>
    </>
  );
}
