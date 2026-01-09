

// import React from 'react';
// import { Link } from 'react-router-dom';
// import { motion } from 'framer-motion';

// function Menubar() {
//   const menuItems = [
//     { path: "/statistics", label: "Statistics", icon: "📊" },
//     { path: "/photos", label: "Violation Clips", icon: "📸" },
//     { path: "/history", label: "Detection History", icon: "⏱" },
//     { path: "/videos", label: "Verified Status", icon: "🎥" },
//     { path: "/reports", label: "Reports", icon: "📑" },
//   ];

//   return (
//     <>
//       {/* Sidebar Menu Always Visible */}
//       <div className="fixed top-20 left-0 h-[calc(100%-5rem)] z-40 pl-4">
//         <div className="flex flex-col gap-1 pt-40">
//           {menuItems.map((item, index) => (
//             <motion.div
//               key={item.path}
//               initial={{ x: -50, opacity: 0 }}
//               animate={{ 
//                 x: 0, 
//                 opacity: 1,
//                 transition: { 
//                   type: "spring", 
//                   stiffness: 400,
//                   damping: 25,
//                   delay: index * 0.08 
//                 }
//               }}
//               whileHover={{ x: 5 }}
//             >
//               <Link
//                 to={item.path}
//                 className={`
//                   relative
//                   flex items-center
//                   pl-6 pr-10 py-2
//                   h-12
//                   bg-gradient-to-r from-gray-200/90 to-gray-300/90
//                   hover:from-gray-100 hover:to-blue-900
//                   text-gray-900
//                   text-sm font-semibold
//                   shadow-lg
//                   hover:shadow-xl
//                   transition-all
//                   duration-200
//                   w-45
//                   clip-arrow-right
//                   group
//                   border-l-4 border-blue-900
//                   hover:border-blue-900
//                 `}
//               >
//                 <span className="text-lg mr-3 text-gray-800">{item.icon}</span>
//                 <span className="text-gray-900 group-hover:text-gray-800">{item.label}</span>
//               </Link>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* CSS for arrow shape */}
//       <style jsx>{`
//         .clip-arrow-right {
//           clip-path: polygon(
//             0% 0%,
//             88% 0%,
//             100% 50%,
//             88% 100%,
//             0% 100%
//           );
//           transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//         }
//         .clip-arrow-right:hover {
//           clip-path: polygon(
//             0% 0%,
//             92% 0%,
//             100% 50%,
//             92% 100%,
//             0% 100%
//           );
//         }
//       `}</style>
//     </>
//   );
// }

// export default Menubar;







import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

function Menubar() {
  const location = useLocation();

  const menuItems = [
    { path: "/statistics", label: "Statistics", icon: "📊" },
    { path: "/photos", label: "Violation Clips", icon: "📸" },
    { path: "/history", label: "Detection History", icon: "⏱" },
    { path: "/videos", label: "Verified Status", icon: "🎥" },
    { path: "/reports", label: "Reports", icon: "📑" },
  ];

  return (
    <>
      <div className="fixed top-40 left-4 z-50 flex flex-col gap-2 pt-20">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.path}
            initial={{ x: -30, opacity: 0 }}
            animate={{
              x: 0,
              opacity: 1,
              transition: {
                delay: index * 0.08,
                type: 'spring',
                stiffness: 300,
                damping: 20,
              },
            }}
            whileHover={{ x: 5 }}
          >
            <Link
              to={item.path}
              className={`
                relative flex items-center
                pl-6 pr-10 py-2 h-12
                bg-gradient-to-r from-gray-200/90 to-gray-300/90
                hover:from-gray-100 hover:to-blue-900
                text-sm font-semibold text-gray-900
                shadow-lg hover:shadow-xl
                transition-all duration-200
                w-52
                clip-arrow-right
                group
                border-l-4 ${
                  location.pathname === item.path
                    ? 'border-blue-900'
                    : 'border-transparent hover:border-blue-900'
                }
              `}
            >
              <span className="text-lg mr-3">{item.icon}</span>
              <span className="group-hover:text-gray-800">{item.label}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* CSS for arrow shape */}
      <style jsx>{`
        .clip-arrow-right {
          clip-path: polygon(
            0% 0%,
            88% 0%,
            100% 50%,
            88% 100%,
            0% 100%
          );
          transition: clip-path 0.3s ease;
        }
        .clip-arrow-right:hover {
          clip-path: polygon(
            0% 0%,
            92% 0%,
            100% 50%,
            92% 100%,
            0% 100%
          );
        }
      `}</style>
    </>
  );
}

export default Menubar;




