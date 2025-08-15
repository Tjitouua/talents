"use client";


import Header from "../components/Header";
import { GoPeople } from "react-icons/go";
import React, { useEffect, useState } from "react";
import { MdOutlineModeEdit } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import Link from 'next/link';
import { useRouter } from "next/navigation"; 

export default function Admin() {

    const [salaries, setSalaries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/salary")
        .then((res) => res.json())
        .then((data) => {
           setSalaries(data),
           setLoading(false);
        })
    }, []);

    if(loading) return <p>Loading...</p>


     return (
        <div className="w-full min-h-screen">
            {/* Header */}
            <Header />

            {/* Content Div */}
            <div className="w-full min-h-[647px] bg-gray-100 flex gap-5 flex-col justify-center items-center px-25 py-5">
                 <label className="text-4xl font-bold text-blue-800">Administrative Dashboard</label>
                 <label className="text-xl text-gray-500">Manage and review all employee salary records</label>

                 {/* Table Div */}
                 <div className="p-5 w-full shadow-md flex flex-col gap-4 pb-7 bg-white">
                     <label className="flex items-center gap-3 font-bold text-2xl"><GoPeople className="text-blue-800" />Admin Panel - Salary Management</label>
                     <label><span className="font-bold">{salaries.length}</span>  <span className="text-gray-700 ml-5">Total Records</span></label>

                     {/* Table */}
                     <table className="w-full border border-gray-300 text-left">
                        {/* Table Head */}
                        <thead className="bg-gray-200">
                            <tr>
                               <th className="py-3 px-4">Name</th>
                               <th className="py-3 px-4">Email</th>
                               <th className="py-3 px-4">Local Salary</th>
                               <th className="py-3 px-4">Euro Salary</th>
                               <th className="py-3 px-4">Commission</th>
                               <th className="py-3 px-4">Display Salary</th>
                               <th className="py-3 px-4">Last Updated</th>
                               <th className="py-3 px-4">Actions</th>
                            </tr>
                        </thead>
                        {/* Table Body */}
                        <tbody>
                           {salaries.map((salary) => (
                            <tr key={salary.id} className="border border-gray-300">
                               <td className="py-3 px-4">{salary.name}</td>
                               <td className="py-3 px-4">{salary.email}</td>
                               <td className="py-3 px-4">{salary.currency} {salary.local_salary}</td>
                               <td className="py-3 px-4">€ {salary.euro_salary}</td>
                               <td className="py-3 px-4">€ {salary.commission}</td>
                               <td className="py-3 px-4">€ {salary.display_salary}</td>
                               <td className="py-3 px-4">{salary.updated_at.slice(0, 10)}</td>
                               <td className="flex py-3 gap-2 px-4"><Link href={`/edit/${salary.id}`}><MdOutlineModeEdit className="cursor-pointer hover:text-green-400 " /></Link> 
                               <MdDeleteOutline
                                onClick={async () => {
                                    if(
                                       confirm(
                                          `Delete ${salary.name} ${salary.email}?`
                                       )
                                    ) {
                                       await fetch(
                                          `http://127.0.0.1:8000/api/salary/${salary.id}`,
                                          { method: "DELETE" }
                                       );
                                       setSalaries(salaries.filter((p) => p.id !== salary.id));
                                    }
                               }}
                                className="cursor-pointer hover:text-red-400 " />
                               </td>
                            </tr>
                            ))}

                        </tbody>
                     </table>
                 </div>
            </div>
        </div>
     );
}