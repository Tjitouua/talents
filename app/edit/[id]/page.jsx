"use client";



// import React from 'react';
// import Header from '../../components/Header';
import Header from "@/app/components/Header";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { BsCurrencyDollar } from "react-icons/bs";
import { FaRegMoneyBillAlt } from "react-icons/fa";
import { FaRegMoneyBill1 } from "react-icons/fa6";
import { FaEuroSign } from "react-icons/fa";
import { PiPercentBold } from "react-icons/pi";
// import { useRouter } from "next/navigation"; 
import { useRouter, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";





export default function Edit() {

    const router = useRouter();
    const params = useParams();
    const id = params.id;


    const [form, setForm] = useState({
          name: "",
          email: "",
          currency: "",
          local_salary: "",
          euro_salary: "",
          commission: "",
          display_salary: "",
    });

    useEffect(() => {
         if(!id) return;
         fetch(`http://127.0.0.1:8000/api/salary/${id}`)
         .then((res) => res.json())
         .then((data) => setForm(data));
    }, [id]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };


    const handleSubmit = async () => {
        const res = await fetch(`http://127.0.0.1:8000/api/salary/${id}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(form),
        });

        if(res.ok) {
            alert("Salary information updated correctly!!")
            router.push("/admin");
        } else {
            alert("Failed to update salary!")
        }

    }






     return (
        <div className="w-full min-h-screen">
            {/* Header */}
            <Header />

            {/* Content Div */}
            <div className="w-full min-h-[647px] pt-6 px-25 flex justify-center items-start">
                {/* Image Div */}
                <div className="w-[65%] h-[600px] bg-green">
                     <img className="w-full h-full object-center" src="/images/money3.jpg" />
                </div>

                {/* Form Div */}
                <div className="w-[35%] pl-7">
                     <div className="shadow-sm border-1 border-gray-200">

                        {/* Top blue part */}
                         <div className="py-2 flex items-center justify-center bg-blue-800 text-white font-bold">
                             <label className="text-3xl">Employee Salary</label>
                         </div>

                        {/* Acutall form texts and inputs */}
                         <div className="py-4 px-7 flex flex-col justify-center items-center gap-5">
                              <label className="text-center text-gray-500 text-sm max-w-[250px]">Enter your details and salary information below</label>

                              {/* Name and Email  Section*/}
                              <div className="w-full flex gap-3">

                                 {/* Name  */}
                                  <div className="w-1/2 flex flex-col gap-2">
                                      <label className="text-gray-600 flex gap-2 items-center"><FaRegUser className="text-sm" />Full Name</label>
                                      <input name="name" value={form.name} readOnly className="w-full pl-2 h-9 border-1 border-gray-300 rounded-sm" placeholder="Full Name" type="text" />
                                  </div>

                                  {/* Email  */}
                                  <div className="w-1/2 flex flex-col gap-2">
                                      <label className="text-gray-600 flex gap-2 items-center"><MdOutlineMailOutline />Email Adress</label>
                                      <input name="email" value={form.email} readOnly className="w-full pl-2 h-9 border-1 border-gray-300 rounded-sm" placeholder="Email Address" type="text" />
                                  </div>
                              </div>

                              
                              {/* Local and Euro Salaries Section*/}
                              <div className="w-full flex gap-3">

                                 {/* Local Salary  */}
                                  <div className="w-1/2 flex flex-col gap-2">
                                      <label className="text-gray-600 flex gap-2 items-center">({form.currency}) Local Salary</label>
                                      <input name="local_salary" value={form.local_salary} onChange={handleChange} className="w-full pl-2 h-9 border-1 border-gray-300 rounded-sm" placeholder="Local Salary" type="text" />
                                  </div>

                                  {/* Euro Salary  */}
                                  <div className="w-1/2 flex flex-col gap-2">
                                      <label className="text-gray-600 flex gap-2 items-center"><FaEuroSign className="text-sm" />Euro Salary</label>
                                      <input name="euro_salary" value={form.euro_salary} onChange={handleChange} className="w-full pl-2 h-9 border-1 border-gray-300 rounded-sm" placeholder="Euro Salary" type="text" />
                                  </div>
                              </div>

                              
                              {/* Commission and Display Salary  Section*/}
                              <div className="w-full flex gap-3">

                                 {/* Commission  */}
                                  <div className="w-1/2 flex flex-col gap-2">
                                      <label className="text-gray-600 flex gap-2 items-center"><PiPercentBold />Commission</label>
                                      <input name="commission" value={form.commission} onChange={handleChange} className="w-full pl-2 h-9 border-1 border-gray-300 rounded-sm" placeholder="Commission" type="text" />
                                  </div>

                                  {/* Display Salary  */}
                                  <div className="w-1/2 flex flex-col gap-2">
                                      <label className="text-gray-600 flex gap-2 items-center"><FaRegMoneyBill1 />Display Salary</label>
                                      <input name="display_salary" value={form.display_salary} readOnly className="w-full pl-2 h-9 border-1 border-gray-300 rounded-sm" placeholder="Display Salary" type="text" />
                                  </div>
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









