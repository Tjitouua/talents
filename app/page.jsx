import Image from "next/image";
import Header from "./components/Header";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import Link from 'next/link';

export default function Home() {
  return (
      <div className="w-full min-h-screen">
          {/* Header */}
          <Header />

          {/* Content Div */}
          <div className="w-full px-25 bg-gradient-to-r from-blue-800 to-blue-200 min-h-[648px] flex justify-between items-center">
                {/* Info Div */}
                 <div className="w-1/2 py-5 flex flex-col gap-6">
                        <label className="text-5xl font-bold text-blue-200">SalaryMaster</label>
                        <label className="text-lg text-white">SalaryMaster is a user-friendly salary management 
                        system that allows users to submit their salary details while giving admins full control to view,
                         edit, and manage records. Users can input salaries in local currency, and admins can update salary
                          in Euros and manage commissions. The system ensures unique email entries and provides a clear,
                           responsive interface for seamless salary tracking.</label>
                          
                          {/* Buttons */}
                          <div className="w-full flex gap-6">
                              <Link href="/user"><button className="px-15 py-3 bg-blue-200 border-1 rounded-md font-bold cursor-pointer hover:bg-white flex items-center gap-4"><FaRegUser /> User</button></Link>
                              <Link href="/admin"><button className="px-15 py-3 bg-blue-200 border-1 rounded-md  font-bold cursor-pointer hover:bg-white flex items-center gap-4"><MdOutlineAdminPanelSettings />Admin</button></Link>
                          </div>
                 </div>

                 {/* Image Div */}
                 <div className="w-1/2">
                      <img className="w-full h-full object-cover" src="/images/money2.png" />
                 </div>
          </div>
      </div>
  );
}























