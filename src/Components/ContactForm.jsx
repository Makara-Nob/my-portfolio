import React, { useState } from 'react'

function ContactForm() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  return (
    <form className="size-full py-8 text-white rounded-lg md:mx-[4.8rem] flex flex-col items-center">
      <h2 className="-mt-5 text-2xl font-bold mb-4">Contact Me</h2>
      
      <input 
        type="email" 
        id="email"
        name="email"
        value={email} 
        onChange={(e) => setEmail(e.target.value)}
        className="w-11/12 p-2 rounded-lg bg-[#F9F6EE] text-black mb-4 lg:w-7/12 xl:w-4/12 xl:p-3.5"
        placeholder="Enter your email"
        required
      />
      
      <textarea
        id="message"
        name="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-11/12 p-2 rounded-lg bg-[#F9F6EE] text-black mb-4 lg:w-7/12 xl:w-4/12"
        placeholder="Write your message here..."
        rows="4"
        required
      ></textarea>

      <button 
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-xl transition duration-300"
      >
        Send Message
      </button>
    </form>
  )
}

export default ContactForm;
