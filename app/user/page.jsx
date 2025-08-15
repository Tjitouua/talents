"use client";


// import React from 'react';
import React, { useEffect, useState } from "react";
import Header from '../components/Header';
import { FaRegUser } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { BsCurrencyDollar } from "react-icons/bs";
import { FaRegMoneyBillAlt } from "react-icons/fa";
import { FaRegMoneyBill1 } from "react-icons/fa6";
import { FaEuroSign } from "react-icons/fa";
import { useRouter } from "next/navigation"; 

export default function User() {

    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
        email: "",
        currency: "",
        local_salary: "", 
        // display_salary: "",
    });

    const handleChange = (e) => {
         setForm({ ...form, [e.target.name]: e.target.value});
    }

    const handleSubmit = async () => {
        const res = await fetch("http://127.0.0.1:8000/api/salary", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        if(res.ok) {
            alert("Salary Information added successfully!!");
            window.location.reload();
            // router.push("/user")
        } else {
            alert("Failed to add salary information")
        }
    }


     return (
        <div className="w-full min-h-screen">
            {/* Header */}
            <Header />

            {/* Content Div */}
            <div className="w-full min-h-[647px] pt-6 px-25 flex justify-center items-start">
                {/* Image Div */}
                <div className="w-[70%] h-[600px] bg-green">
                     <img className="w-full h-full object-center" src="/images/money3.jpg" />
                </div>

                {/* Form Div */}
                <div className="w-[30%] pl-7">
                     <div className="shadow-sm border-1 border-gray-200">

                        {/* Top blue part */}
                         <div className="py-2 flex items-center justify-center bg-blue-800 text-white font-bold">
                             <label className="text-3xl">Employee Salary</label>
                         </div>

                        {/* Acutall form texts and inputs */}
                         <div className="py-4 px-7 flex flex-col justify-center items-center gap-5">
                              <label className="text-center text-gray-500 text-sm max-w-[250px]">Enter your details and salary information below</label>

                              {/* Full name */}
                              <div className="w-full flex flex-col gap-2">
                                  <label className="text-gray-700 flex items-center gap-2"><FaRegUser className="text-sm" />Full Name</label>
                                  <input name="name" value={form.name} onChange={handleChange} className="w-full pl-3 h-9 rounded-sm border-1 border-gray-500" placeholder="Enter your full name" type="text" />
                              </div>

                              
                              {/* Email address */}
                              <div className="w-full flex flex-col gap-2">
                                  <label className="text-gray-700 flex items-center gap-2"><MdOutlineMailOutline />Email Address</label>
                                  <input name="email" value={form.email} onChange={handleChange} className="w-full pl-3 h-9 rounded-sm border-1 border-gray-500" placeholder="Enter your full name" type="text" />
                              </div>
                              
                              {/* Currency  */}
                              <div className="w-full flex flex-col gap-2">
                              <label className="text-gray-700 flex items-center gap-2"><BsCurrencyDollar />Currency</label>
                              <select name="currency" value={form.currency} onChange={handleChange} className="w-full pl-3 h-9 rounded-sm border-1 border-gray-500">
                                  <option value="None">None</option>
                                  <option value="$">($) US Dollars</option>
                                  <option value="€">(€) Euros</option>
                                  <option value="R">(R) Rand</option>
                                  <option value="NAD">(NAD) Namibian dollars</option>
                              </select>
                              </div>

                              
                              {/* Salary name */}
                              <div className="w-full flex flex-col gap-2">
                                  <label className="text-gray-700 flex items-center gap-2"><FaRegMoneyBill1 />Salary (Local Currency)</label>
                                  <input name="local_salary" value={form.local_salary} onChange={handleChange} className="w-full pl-3 h-9 rounded-sm border-1 border-gray-500" placeholder="Enter your full name" type="text" />
                              </div>

                              {/* Submit Button */}
                              <button onClick={handleSubmit} className="w-full h-11 mb-4 mt-2 flex justify-center items-center gap-3 cursor-pointer rounded-sm bg-gradient-to-r from-blue-900 to-blue-500 text-white font-bold  hover:from-white hover:to-white hover:text-blue-800 hover:border-1 hover:border-gray-500"><FaEuroSign className="text-sm" />Submit</button>
                         </div>
                     </div>

                </div>
            </div>
        </div>
     );
}









