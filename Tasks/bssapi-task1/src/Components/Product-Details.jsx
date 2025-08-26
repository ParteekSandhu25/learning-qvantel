// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";

// export default function ProductDetails() {
//   const [apiData, setApiData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   //   const accountId = "0FULPWXH00";
//   const { accountId } = useParams();

//   useEffect(() => {
//     // Replace with your actual API endpoint
//     const apiUrl = `/api/customer-accounts?filter=(EQ%20account-id%20"${accountId}")&include=agreements-as-subscription.agreement-items.product.product-offering`;

//     fetch(apiUrl)
//       .then((res) => {
//         if (!res.ok) {
//           setError(true);
//           throw new Error(`HTTP error! Status: ${res.status}`);
//         }
//         return res.json();
//       })
//       .then((data) => {
//         setApiData(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching API data:", err);
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>Loading products...</p>;
//   if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
//   if (!apiData) return <p>No data found.</p>;

//   const offeringsMap = {};
//   const productsMap = {};

//   apiData.included.forEach((item) => {
//     if (item.type === "product-offerings") {
//       offeringsMap[item.id] = item;
//     }
//     if (item.type === "products") {
//       productsMap[item.id] = item;
//     }
//   });

//   const groupedProducts = {};

//   Object.values(productsMap).forEach((product) => {
//     const offeringId = product.relationships?.["product-offering"]?.data?.id;
//     const offering = offeringsMap[offeringId];
//     const productType = product.attributes?.["product-type"] || "other";

//     const productDetails = {
//       id: product.id,
//       name: offering?.attributes?.name || "Unnamed Product",
//       type: productType,
//       description:
//         offering?.attributes?.description || "No description provided",
//       status: product.attributes?.["lifecycle-status"],
//       startDate: product.attributes?.["valid-for"]?.["start-datetime"],
//       endDate: product.attributes?.["valid-for"]?.["end-datetime"],
//       allowances:
//         offering?.relationships?.allowances?.data?.map((a) => a.id) || [],
//       numberResource: product.attributes?.characteristics?.CH_NumberResource,
//     };

//     if (!groupedProducts[productType]) {
//       groupedProducts[productType] = [];
//     }
//     groupedProducts[productType].push(productDetails);
//   });

//   // Helpers for badge colors
//   const typeColors = {
//     addon: "bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/30",
//     barring: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30",
//     device: "bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30",
//     "main-offer": "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/30",
//     other: "bg-slate-500/15 text-slate-300 ring-1 ring-slate-400/30",
//     subscription:
//       "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30",
//     suspension: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30",
//   };

//   const statusColors = (s) => {
//     const v = (s || "").toLowerCase();
//     if (v === "active")
//       return "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30";
//     if (v === "pending")
//       return "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30";
//     if (v === "suspended")
//       return "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30";
//     return "bg-slate-500/15 text-slate-300 ring-1 ring-slate-400/30";
//   };

//   if (!loading && error) {
//     return (
//       <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-red-400 via-red-500 to-red-600 text-white">
//         <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl flex flex-col items-center gap-4 animate-bounce">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             className="h-16 w-16 text-white drop-shadow-lg"
//             fill="none"
//             viewBox="0 0 24 24"
//             stroke="currentColor"
//             strokeWidth={2}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M18.364 5.636L5.636 18.364M5.636 5.636l12.728 12.728"
//             />
//           </svg>
//           <h1 className="text-3xl font-bold">Invalid MSISDN</h1>
//           <p className="text-lg opacity-80">
//             We couldn’t find any data for the number you entered. Please
//             double-check and try again.
//           </p>
//           <button
//             onClick={() => navigate(-1)}
//             className="mt-4 px-6 py-3 bg-white text-red-600 font-semibold rounded-lg shadow-lg hover:bg-red-100 transition-all"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen relative overflow-hidden">
//       {/* Subtle background grid + gradient glow */}
//       <style>{`
//         .bg-grid {
//           background-image:
//             radial-gradient(transparent 1px, rgba(255,255,255,0.06) 1px),
//             linear-gradient(135deg, rgba(99,102,241,0.10), rgba(16,185,129,0.10));
//           background-size: 20px 20px, 100% 100%;
//         }
//         .card-glow:hover {
//           box-shadow:
//             0 10px 30px rgba(0,0,0,0.25),
//             0 0 0 1px rgba(255,255,255,0.06) inset,
//             0 0 40px rgba(99,102,241,0.25),
//             0 0 60px rgba(16,185,129,0.15);
//         }
//       `}</style>

//       <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />
//       <div className="absolute inset-0 bg-grid opacity-60" />

//       <div className="relative mx-auto max-w-7xl px-4 py-12">
//         {/* Hero */}
//         <div className="mb-10">
//           <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
//             <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
//               All Products by Type
//             </span>
//           </h2>
//           <p className="mt-3 text-slate-300/80">
//             Beautiful, categorized view of every product with rich details,
//             badges, and smooth interactions.
//           </p>
//         </div>

//         {/* Sections */}
//         <div className="space-y-10">
//           {Object.keys(groupedProducts).map((type) => (
//             <section key={type} className="transition-all">
//               {/* Section header */}
//               <div className="sticky top-0 z-10 -mx-4 px-4 py-3 backdrop-blur-md bg-slate-900/40 border-b border-white/5">
//                 <div className="flex items-center gap-3">
//                   <span
//                     className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
//                       typeColors[type] || typeColors.other
//                     }`}
//                   >
//                     {type}
//                   </span>
//                   <span className="text-slate-400 text-sm">
//                     {groupedProducts[type].length} item
//                     {groupedProducts[type].length > 1 ? "s" : ""}
//                   </span>
//                 </div>
//               </div>

//               {/* Cards grid */}
//               <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {groupedProducts[type].map((p) => (
//                   <article
//                     onMouseMove={(e) => {
//                       const r = e.currentTarget.getBoundingClientRect();
//                       e.currentTarget.style.setProperty(
//                         "--x",
//                         `${e.clientX - r.left}px`
//                       );
//                       e.currentTarget.style.setProperty(
//                         "--y",
//                         `${e.clientY - r.top}px`
//                       );
//                     }}
//                     key={p.id}
//                     className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl card-glow"
//                   >
//                     {/* Accent gradient bar */}
//                     <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-60" />
//                     <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-60" />

//                     {/* Title + badges */}
//                     <div className="flex items-start justify-between gap-4">
//                       <h4 className="text-lg font-semibold text-white/95 tracking-tight">
//                         {p.name}
//                       </h4>
//                       <span
//                         className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColors(
//                           p.status
//                         )}`}
//                       >
//                         {p.status || "unknown"}
//                       </span>
//                     </div>

//                     {/* Description */}
//                     <p className="mt-2 text-sm leading-6 text-slate-300/90">
//                       <span className="font-medium text-slate-200/90">
//                         Description:
//                       </span>{" "}
//                       {p.description}
//                     </p>

//                     {/* Meta rows */}
//                     <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
//                       <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
//                         <span className="text-slate-300/80">Start</span>
//                         <span className="font-medium text-slate-100">
//                           {p.startDate
//                             ? new Date(p.startDate).toLocaleDateString()
//                             : "N/A"}
//                         </span>
//                       </div>
//                       <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
//                         <span className="text-slate-300/80">End</span>
//                         <span className="font-medium text-slate-100">
//                           {p.endDate
//                             ? new Date(p.endDate).toLocaleDateString()
//                             : "N/A"}
//                         </span>
//                       </div>

//                       {p.numberResource && (
//                         <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
//                           <span className="text-slate-300/80">
//                             Number Resource
//                           </span>
//                           <span className="font-mono text-slate-100">
//                             {p.numberResource}
//                           </span>
//                         </div>
//                       )}
//                     </div>

//                     {/* Allowances */}
//                     {p.allowances?.length > 0 && (
//                       <div className="mt-4">
//                         <div className="text-sm text-slate-300/80 mb-1">
//                           Allowances
//                         </div>
//                         <div className="flex flex-wrap gap-2">
//                           {p.allowances.map((a) => (
//                             <span
//                               key={a}
//                               className="inline-flex animate-[fadeIn_400ms_ease-out] items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200/90 transition-colors hover:border-white/20 hover:bg-white/10"
//                             >
//                               {a}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     )}

//                     {/* Hover action hint */}
//                     <div className="mt-5 flex items-center justify-between">
//                       <span
//                         className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wide ${
//                           typeColors[type] || typeColors.other
//                         }`}
//                       >
//                         {type}
//                       </span>
//                       <button
//                         className="rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 text-xs text-white/90 transition-all hover:scale-[1.03] hover:border-white/20 hover:bg-white/20 active:scale-[0.99]"
//                         onClick={() => console.log("Open", p.id)}
//                       >
//                         View details
//                       </button>
//                     </div>

//                     {/* Subtle gradient hover overlay */}
//                     <div
//                       className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
//                       style={{
//                         background:
//                           "radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(99,102,241,0.12), transparent 40%)",
//                       }}
//                     />
//                   </article>
//                 ))}
//               </div>
//             </section>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { accountId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const apiUrl = `/api/customer-accounts?filter=(EQ%20account-id%20"${accountId}")&include=agreements-as-subscription.agreement-items.product.product-offering`;

    fetch(apiUrl)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }

        return res.json();
      })
      .then((data) => {
        if (data.data.length != 0) {
          toast.success("Product Details fetched successfully...");
        } else {
          toast.error("Enter valid account-id");
        }
        setApiData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching API data:", err);
        toast.error("Enter valid account-id");
        setError(err.message);
        setLoading(false);
      });
  }, [accountId]);

  if (loading) return <p>Loading products...</p>;

  if (error || !apiData || !apiData.included || apiData.included.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-red-400 via-red-500 to-red-600 text-white">
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl flex flex-col items-center gap-4 animate-bounce">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-16 w-16 text-white drop-shadow-lg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M18.364 5.636L5.636 18.364M5.636 5.636l12.728 12.728"
            />
          </svg>
          <h1 className="text-3xl font-bold">Invalid MSISDN</h1>
          <p className="text-lg opacity-80">
            We couldn’t find any data for the number you entered. Please
            double-check and try again.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 px-6 py-3 bg-white text-red-600 font-semibold rounded-lg shadow-lg hover:bg-red-100 transition-all"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // --- Process API data ---
  const offeringsMap = {};
  const productsMap = {};

  apiData.included.forEach((item) => {
    if (item.type === "product-offerings") {
      offeringsMap[item.id] = item;
    }
    if (item.type === "products") {
      productsMap[item.id] = item;
    }
  });

  const groupedProducts = {};

  Object.values(productsMap).forEach((product) => {
    const offeringId = product.relationships?.["product-offering"]?.data?.id;
    const offering = offeringsMap[offeringId];
    const productType = product.attributes?.["product-type"] || "other";

    const productDetails = {
      id: product.id,
      name: offering?.attributes?.name || "Unnamed Product",
      type: productType,
      description:
        offering?.attributes?.description || "No description provided",
      status: product.attributes?.["lifecycle-status"],
      startDate: product.attributes?.["valid-for"]?.["start-datetime"],
      endDate: product.attributes?.["valid-for"]?.["end-datetime"],
      allowances:
        offering?.relationships?.allowances?.data?.map((a) => a.id) || [],
      numberResource: product.attributes?.characteristics?.CH_NumberResource,
    };

    if (!groupedProducts[productType]) {
      groupedProducts[productType] = [];
    }
    groupedProducts[productType].push(productDetails);
  });

  const typeColors = {
    addon: "bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/30",
    barring: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30",
    device: "bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30",
    "main-offer": "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/30",
    other: "bg-slate-500/15 text-slate-300 ring-1 ring-slate-400/30",
    subscription:
      "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30",
    suspension: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30",
  };

  const statusColors = (s) => {
    const v = (s || "").toLowerCase();
    if (v === "active")
      return "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30";
    if (v === "pending")
      return "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30";
    if (v === "suspended")
      return "bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30";
    return "bg-slate-500/15 text-slate-300 ring-1 ring-slate-400/30";
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <style>{`
        .bg-grid {
          background-image:
            radial-gradient(transparent 1px, rgba(255,255,255,0.06) 1px),
            linear-gradient(135deg, rgba(99,102,241,0.10), rgba(16,185,129,0.10));
          background-size: 20px 20px, 100% 100%;
        }
        .card-glow:hover {
          box-shadow:
            0 10px 30px rgba(0,0,0,0.25),
            0 0 0 1px rgba(255,255,255,0.06) inset,
            0 0 40px rgba(99,102,241,0.25),
            0 0 60px rgba(16,185,129,0.15);
        }
      `}</style>

      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />
      <div className="absolute inset-0 bg-grid opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
              All Products by Type
            </span>
          </h2>
          <p className="mt-3 text-slate-300/80">
            Beautiful, categorized view of every product with rich details,
            badges, and smooth interactions.
          </p>
        </div>

        <div className="space-y-10">
          {Object.keys(groupedProducts).map((type) => (
            <section key={type} className="transition-all">
              <div className="sticky top-0 z-10 -mx-4 px-4 py-3 backdrop-blur-md bg-slate-900/40 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                      typeColors[type] || typeColors.other
                    }`}
                  >
                    {type}
                  </span>
                  <span className="text-slate-400 text-sm">
                    {groupedProducts[type].length} item
                    {groupedProducts[type].length > 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupedProducts[type].map((p) => (
                  <article
                    onMouseMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty(
                        "--x",
                        `${e.clientX - r.left}px`
                      );
                      e.currentTarget.style.setProperty(
                        "--y",
                        `${e.clientY - r.top}px`
                      );
                    }}
                    key={p.id}
                    className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl card-glow"
                  >
                    <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-60" />
                    <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-60" />

                    <div className="flex items-start justify-between gap-4">
                      <h4 className="text-lg font-semibold text-white/95 tracking-tight">
                        {p.name}
                      </h4>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusColors(
                          p.status
                        )}`}
                      >
                        {p.status || "unknown"}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-300/90">
                      <span className="font-medium text-slate-200/90">
                        Description:
                      </span>{" "}
                      {p.description}
                    </p>

                    <div className="mt-4 grid grid-cols-1 gap-2 text-sm">
                      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                        <span className="text-slate-300/80">Start</span>
                        <span className="font-medium text-slate-100">
                          {p.startDate
                            ? new Date(p.startDate).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                        <span className="text-slate-300/80">End</span>
                        <span className="font-medium text-slate-100">
                          {p.endDate
                            ? new Date(p.endDate).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </div>

                      {p.numberResource && (
                        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                          <span className="text-slate-300/80">
                            Number Resource
                          </span>
                          <span className="font-mono text-slate-100">
                            {p.numberResource}
                          </span>
                        </div>
                      )}
                    </div>

                    {p.allowances?.length > 0 && (
                      <div className="mt-4">
                        <div className="text-sm text-slate-300/80 mb-1">
                          Allowances
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {p.allowances.map((a) => (
                            <span
                              key={a}
                              className="inline-flex animate-[fadeIn_400ms_ease-out] items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200/90 transition-colors hover:border-white/20 hover:bg-white/10"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wide ${
                          typeColors[type] || typeColors.other
                        }`}
                      >
                        {type}
                      </span>
                      <button
                        className="rounded-xl border border-white/10 bg-white/10 px-3 py-1.5 text-xs text-white/90 transition-all hover:scale-[1.03] hover:border-white/20 hover:bg-white/20 active:scale-[0.99]"
                        onClick={() => console.log("Open", p.id)}
                      >
                        View details
                      </button>
                    </div>

                    <div
                      className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(99,102,241,0.12), transparent 40%)",
                      }}
                    />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
