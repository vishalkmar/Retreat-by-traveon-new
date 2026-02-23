import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Subscribe from "../components/Subscribe";
import PackagesCarousel from "../components/packages/PackageCrawsel.jsx";
import PackagesListingLayout from "../components/packages/PackagesListingLayout.jsx";
import { useEffect, useState } from "react";

export default function PackagesIndex() {
  const [apiPackages, setApiPackages] = useState([]);

  // const oman = [
  //   {
  //     id: "1",
  //     image:
  //       "https://static.saltinourhair.com/wp-content/uploads/2018/05/23154610/oman-route-guide-header-1440x1440.jpg",
  //     title: "Wonders of Europe Winter",
  //     recommended: true,
  //     durationLabel: "12N/13D",
  //     rating: 4.9,
  //     reviewsCountLabel: "(891)",
  //     oldPrice: "₹3 91 571",
  //     price: "₹3 33 100",
  //     discountLabel: "15% OFF",
  //     routeSummary: "2N Paris • 2N Belgium • +5 More",
  //     pointsBanner: {
  //       badgeText: "HOLIDAY REWARDS",
  //       label: "Earn 3 331 Loyal Points",
  //     },
  //     includes: ["flights", "hotel", "sightseeing", "visa", "meals"],
  //     itinerariesText:
  //       "Paris, Belgium, Germany, Basel, Innsbruck, Rovigo, Chianciano Terme",
  //     ctaLabel: "View Details",
  //     onCtaClick: (item) => console.log("open", item),
  //   },
  //   {
  //     id: "2",
  //     image:
  //       "https://static.saltinourhair.com/wp-content/uploads/2018/05/23154610/oman-route-guide-header-1440x1440.jpg",
  //     title: "Wonders of Europe Winter",
  //     recommended: true,
  //     durationLabel: "12N/13D",
  //     rating: 4.9,
  //     reviewsCountLabel: "(891)",
  //     oldPrice: "₹3 91 571",
  //     price: "₹3 33 100",
  //     discountLabel: "15% OFF",
  //     routeSummary: "2N Paris • 2N Belgium • +5 More",
  //     pointsBanner: {
  //       badgeText: "HOLIDAY REWARDS",
  //       label: "Earn 3 331 Loyal Points",
  //     },
  //     includes: ["flights", "hotel", "sightseeing", "visa", "meals"],
  //     itinerariesText:
  //       "Paris, Belgium, Germany, Basel, Innsbruck, Rovigo, Chianciano Terme",
  //     ctaLabel: "View Details",
  //     onCtaClick: (item) => console.log("open", item),
  //   },
  //   {
  //     id: "3",
  //     image:
  //       "https://static.saltinourhair.com/wp-content/uploads/2018/05/23154610/oman-route-guide-header-1440x1440.jpg",
  //     title: "Wonders of Europe Winter",
  //     recommended: true,
  //     durationLabel: "12N/13D",
  //     rating: 4.9,
  //     reviewsCountLabel: "(891)",
  //     oldPrice: "₹3 91 571",
  //     price: "₹3 33 100",
  //     discountLabel: "15% OFF",
  //     routeSummary: "2N Paris • 2N Belgium • +5 More",
  //     pointsBanner: {
  //       badgeText: "HOLIDAY REWARDS",
  //       label: "Earn 3 331 Loyal Points",
  //     },
  //     includes: ["flights", "hotel", "sightseeing", "visa", "meals"],
  //     itinerariesText:
  //       "Paris, Belgium, Germany, Basel, Innsbruck, Rovigo, Chianciano Terme",
  //     ctaLabel: "View Details",
  //     onCtaClick: (item) => console.log("open", item),
  //   },
  // ];

  // const seychelles = [...oman].map((x) => ({ ...x, id: `s-${x.id}` }));
  // const viatnam = [...oman].map((x) => ({ ...x, id: `v-${x.id}` }));
  // const group = [...oman].map((x) => ({ ...x, id: `g-${x.id}` }));
  // const customized = [...oman].map((x) => ({ ...x, id: `c-${x.id}` }));



  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5050/packages"); // if your endpoint is /pack, change here
        if (!res.ok) throw new Error("API error");
        const jsondata = await res.json();
        console.log("API packages:", jsondata);
        setApiPackages(jsondata);
      } catch (error) {
        console.error("Error fetching packages:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen pt-28">
      <Navbar />

      <PackagesListingLayout pageTitle="Tour Packages" totalCount={284}>
        <PackagesCarousel title="Oman Tour Packages" items={apiPackages} />
        <PackagesCarousel title="Seychelles Tour Packages" items={apiPackages} />
        <PackagesCarousel title="Viatnam Tour Packages" items={apiPackages} />
        <PackagesCarousel title="Customized Tour Packages" items={apiPackages} />
        <PackagesCarousel title="Group Tour Packages" items={apiPackages} />


      </PackagesListingLayout>

      <Subscribe />
      <Footer />
    </div>
  );
}
