// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";
// import { useNavigate, useParams } from "react-router-dom";

// export default function Home() {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [individualId, setIndividualId] = useState("");
//   const [error, setError] = useState(false);
//   const navigate = useNavigate();
//   const { number } = useParams();

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         setLoading(true);
//         const res = await fetch(
//           `/api/resources?filter=(AND%20(EQ%20primary-id%20%${number}%22)%20(EQ%20resource-type%20%22msisdn%22))&include=agreement.customer-account,agreement.customer-account.customer-party,agreement.customer-account.customer-party.contact-media,agreement.customer-account.customer-party.identifications`
//         );
//         if (res.ok) {
//           setError(false);
//           toast.success("Fetched data Succesfully");
//         } else {
//           setError(true);
//         }
//         const json = await res.json();

//         const included = json.included || [];

//         // Extract customer account info
//         const customerAccount = included.find(
//           (item) => item.type === "customer-accounts"
//         );
//         const accountInfo = {
//           status: customerAccount?.attributes?.["lifecycle-status"] || "NA",
//           name: customerAccount?.attributes?.name || "NA",
//           accountId: customerAccount?.attributes?.["account-id"] || "NA",
//           accountType: customerAccount?.attributes?.["account-type"] || "NA",
//           validity:
//             customerAccount?.attributes?.["valid-for"]?.["start-datetime"] ||
//             "NA",
//         };

//         // Extract personal info
//         const individual = included.find((item) => item.type === "individuals");

//         console.log("individuals: ", individual);
//         setIndividualId(individual.id);

//         const personalInfo = {
//           firstName: individual?.attributes?.["given-name"] || "NA",
//           lastName: individual?.attributes?.["family-name"] || "NA",
//           formatted: individual?.attributes?.["formatted-name"] || "NA",
//           countryOfBirth: individual?.attributes?.["country-of-birth"] || "NA",
//           dob: individual?.attributes?.["date-of-birth"] || "NA",
//           gender: individual?.attributes?.gender || "NA",
//           language: individual?.attributes?.language || "NA",
//           maritalStatus: individual?.attributes?.["marital-status"] || "NA",
//         };

//         // Extract contact info
//         const postalAddress = included.find(
//           (item) =>
//             item.type === "contact-media" &&
//             item.attributes?.["medium-type"] === "postal-address"
//         );
//         const emailAddress = included.find(
//           (item) =>
//             item.type === "contact-media" &&
//             item.attributes?.["medium-type"] === "email-address"
//         );

//         const contactInfo = {
//           postalAddress: postalAddress
//             ? `${postalAddress.attributes.medium?.street || ""}, ${
//                 postalAddress.attributes.medium?.city || ""
//               }, ${postalAddress.attributes.medium?.country || ""} - ${
//                 postalAddress.attributes.medium?.["postal-code"] || ""
//               }`
//             : "NA",
//           emailAddress: emailAddress?.attributes?.medium?.email || "NA",
//         };

//         // Extract identification info
//         const identification = included.find(
//           (item) => item.type === "identifications"
//         );
//         const identificationInfo = {
//           id: identification?.attributes?.["identification-id"] || "NA",
//           type: identification?.attributes?.["identification-type"] || "NA",
//           issuingAuthority:
//             identification?.attributes?.["issuing-authority"]?.name || "NA",
//           issuingCountry:
//             identification?.attributes?.["issuing-authority"]?.country || "NA",
//         };

//         setData({ accountInfo, personalInfo, contactInfo, identificationInfo });
//       } catch (error) {
//         toast.error("❌ Error fetching API data.");
//         console.error("Error fetching API:", error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchData();
//   }, []);

//   if (loading)
//     return <div className="text-center mt-10 text-lg">Loading...</div>;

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
//     <div className="flex flex-col items-center  space-y-6 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 min-h-screen p-6">
//       {/* Floating Update Button */}
//       <button
//         onClick={() => {
//           navigate("/update-individual/" + individualId);
//         }}
//         className="px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
//                  text-white font-semibold rounded-xl shadow-lg transform transition-all
//                  hover:scale-110 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-purple-300
//                   cursor-pointer"
//       >
//         ✏️ Update Individuals
//       </button>

//       {/* Card Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
//         <Card
//           title="📂 Account Information"
//           items={data.accountInfo}
//           gradient="from-blue-400 to-indigo-500"
//         />
//         <Card
//           title="👤 Personal Details"
//           items={data.personalInfo}
//           gradient="from-pink-400 to-rose-500"
//         />
//         <Card
//           title="📬 Contact Details"
//           items={data.contactInfo}
//           gradient="from-green-400 to-emerald-500"
//         />
//         <Card
//           title="🆔 Identification"
//           items={data.identificationInfo}
//           gradient="from-orange-400 to-red-500"
//         />
//       </div>
//     </div>
//   );
// }

// function Card({ title, items, gradient }) {
//   return (
//     <div
//       className={`bg-white/30 backdrop-blur-lg shadow-xl rounded-2xl p-6 border border-white/40
//                   transform transition-all duration-500 hover:scale-[1.05] hover:shadow-2xl`}
//     >
//       <h2
//         className={`text-xl font-bold mb-1 bg-gradient-to-r ${gradient} text-transparent bg-clip-text`}
//       >
//         {title}
//       </h2>
//       <ul className="space-y-1">
//         {Object.entries(items).map(([key, value], i) => (
//           <li
//             key={key}
//             className={`capitalize flex justify-between items-center p-3 rounded-lg transition duration-300
//                         ${
//                           i % 2 === 0 ? "bg-white/20" : "bg-white/10"
//                         } hover:bg-white/30`}
//           >
//             <span className="font-medium text-gray-700 drop-shadow-sm">
//               {key.replace(/([A-Z])/g, " $1").toLowerCase()}:
//             </span>
//             <span className="text-gray-900 font-semibold drop-shadow-sm">
//               {value}
//             </span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [individualId, setIndividualId] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const { number } = useParams();

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(
          `/api/resources?filter=(AND%20(EQ%20primary-id%20%${number}%22)%20(EQ%20resource-type%20%22msisdn%22))&include=agreement.customer-account,agreement.customer-account.customer-party,agreement.customer-account.customer-party.contact-media,agreement.customer-account.customer-party.identifications`
        );
        if (res.ok) {
          setError(false);
          toast.success("✨ Data fetched successfully!");
        } else {
          setError(true);
        }
        const json = await res.json();

        const included = json.included || [];
        const customerAccount = included.find(
          (item) => item.type === "customer-accounts"
        );

        const accountInfo = {
          status: customerAccount?.attributes?.["lifecycle-status"] || "NA",
          name: customerAccount?.attributes?.name || "NA",
          accountId: customerAccount?.attributes?.["account-id"] || "NA",
          accountType: customerAccount?.attributes?.["account-type"] || "NA",
          validity:
            customerAccount?.attributes?.["valid-for"]?.["start-datetime"] ||
            "NA",
        };

        const individual = included.find((item) => item.type === "individuals");
        setIndividualId(individual.id);

        const personalInfo = {
          firstName: individual?.attributes?.["given-name"] || "NA",
          lastName: individual?.attributes?.["family-name"] || "NA",
          formatted: individual?.attributes?.["formatted-name"] || "NA",
          countryOfBirth: individual?.attributes?.["country-of-birth"] || "NA",
          dob: individual?.attributes?.["date-of-birth"] || "NA",
          gender: individual?.attributes?.gender || "NA",
          language: individual?.attributes?.language || "NA",
          maritalStatus: individual?.attributes?.["marital-status"] || "NA",
        };

        const postalAddress = included.find(
          (item) =>
            item.type === "contact-media" &&
            item.attributes?.["medium-type"] === "postal-address"
        );
        const emailAddress = included.find(
          (item) =>
            item.type === "contact-media" &&
            item.attributes?.["medium-type"] === "email-address"
        );

        const contactInfo = {
          postalAddress: postalAddress
            ? `${postalAddress.attributes.medium?.street || ""}, ${
                postalAddress.attributes.medium?.city || ""
              }, ${postalAddress.attributes.medium?.country || ""} - ${
                postalAddress.attributes.medium?.["postal-code"] || ""
              }`
            : "NA",
          emailAddress: emailAddress?.attributes?.medium?.email || "NA",
        };

        const identification = included.find(
          (item) => item.type === "identifications"
        );
        const identificationInfo = {
          id: identification?.attributes?.["identification-id"] || "NA",
          type: identification?.attributes?.["identification-type"] || "NA",
          issuingAuthority:
            identification?.attributes?.["issuing-authority"]?.name || "NA",
          issuingCountry:
            identification?.attributes?.["issuing-authority"]?.country || "NA",
        };

        setData({ accountInfo, personalInfo, contactInfo, identificationInfo });
      } catch (error) {
        toast.error("❌ Error fetching API data.");
        console.error("Error fetching API:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <h1 className="text-white text-2xl animate-pulse">Loading...</h1>
      </div>
    );

  if (!loading && error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-red-400 via-red-500 to-red-700 text-white">
        <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-8 rounded-3xl shadow-2xl flex flex-col items-center gap-6 animate-fadeIn">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-20 w-20 text-white drop-shadow-lg animate-bounce"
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
          <h1 className="text-4xl font-bold drop-shadow">Invalid MSISDN</h1>
          <p className="text-lg opacity-90 text-center max-w-lg">
            We couldn’t find any data for the number you entered. Please
            double-check and try again.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-red-400 text-white font-semibold rounded-xl shadow-lg hover:scale-110 transition-transform"
          >
            ⬅ Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-10 bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100 min-h-screen py-12">
      {/* Floating Update Button */}
      <button
        onClick={() => navigate("/update-individual/" + individualId)}
        className="px-8 py-3 cursor-pointer bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 
                 text-white font-bold rounded-2xl shadow-lg transform transition-all 
                 hover:scale-110 hover:shadow-pink-400/50 hover:rotate-1
                 focus:outline-none focus:ring-4 focus:ring-purple-300 animate-pulse"
      >
        ✏️ Update Individuals
      </button>

      {/* Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl animate-fadeIn">
        <Card
          title="📂 Account Information"
          items={data.accountInfo}te
          gradient="from-cyan-400 via-blue-500 to-indigo-600"
        />
        <Card
          title="👤 Personal Details"
          items={data.personalInfo}
          gradient="from-pink-400 via-fuchsia-500 to-rose-600"
        />
        <Card
          title="📬 Contact Details"
          items={data.contactInfo}
          gradient="from-emerald-400 via-green-500 to-teal-600"
        />
        <Card
          title="🆔 Identification"
          items={data.identificationInfo}
          gradient="from-orange-400 via-amber-500 to-red-500"
        />
      </div>
    </div>
  );
}

function Card({ title, items, gradient }) {
  return (
    <div
      className={`bg-white/30 backdrop-blur-2xl shadow-2xl rounded-3xl p-4 border border-white/40 
                  transform transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-400/40`}
    >
      <h2
        className={`text-2xl font-extrabold mb-4 bg-gradient-to-r ${gradient} text-transparent bg-clip-text drop-shadow`}
      >
        {title}
      </h2>
      <ul className="space-y-3">
        {Object.entries(items).map(([key, value], i) => (
          <li
            key={key}
            className={`capitalize flex justify-between items-center p-4 rounded-xl transition-all
                        ${
                          i % 2 === 0 ? "bg-white/40" : "bg-white/20"
                        } hover:bg-white/60 hover:scale-[1.02]`}
          >
            <span className="font-medium text-gray-700 drop-shadow-sm">
              {key.replace(/([A-Z])/g, " $1").toLowerCase()}:
            </span>
            <span className="text-gray-900 font-semibold drop-shadow-sm">
              {value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
