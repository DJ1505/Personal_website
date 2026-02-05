"use client"

import { useState } from "react"
import Link from "next/link"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    purpose: "",
    terms: false,
  })
  const [formError, setFormError] = useState("")
  const [formSuccess, setFormSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormError("")
    setFormSuccess(false)

    if (!formData.name.trim()) {
      setFormError("Please enter your name.")
      return
    }
    if (!formData.email.trim()) {
      setFormError("Please enter your email.")
      return
    }
    if (!formData.purpose) {
      setFormError("Please select a purpose.")
      return
    }
    if (!formData.terms) {
      setFormError("Please accept the terms and conditions.")
      return
    }

    // Success
    setFormSuccess(true)
    setFormData({ name: "", email: "", purpose: "", terms: false })
  }

  return (
    <section className="py-16 bg-white" id="contact">
      <div className="w-full max-w-[1100px] mx-auto px-6">
        <h2 className="animate-on-scroll text-2xl md:text-3xl font-bold mb-3 text-[#1a1a1f]">Let's work together</h2>
        <p className="animate-on-scroll text-[#6b6b7b] mb-8 max-w-[600px]">
          Building great products with AI, data, and user focus. Reach out for product roles, collaborations, or a
          chat.
        </p>

        <form className="animate-scale-in max-w-[480px] mb-8" onSubmit={handleSubmit}>
          <div className="mb-5">
            <label htmlFor="name" className="block text-sm font-medium mb-1 text-[#1a1a1f]">
              Name *
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your name"
              className="w-full px-4 py-3 text-base border border-[#e2e8f0] rounded-lg bg-white focus:outline-none focus:border-blue-600 transition-colors"
            />
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="block text-sm font-medium mb-1 text-[#1a1a1f]">
              Email *
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              className="w-full px-4 py-3 text-base border border-[#e2e8f0] rounded-lg bg-white focus:outline-none focus:border-blue-600 transition-colors"
            />
          </div>

          <div className="mb-5">
            <label htmlFor="purpose" className="block text-sm font-medium mb-1 text-[#1a1a1f]">
              Purpose *
            </label>
            <select
              id="purpose"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              className="w-full px-4 py-3 text-base border border-[#e2e8f0] rounded-lg bg-white focus:outline-none focus:border-blue-600 transition-colors"
            >
              <option value="">Select...</option>
              <option value="hire">Hiring / Role</option>
              <option value="collab">Collaboration</option>
              <option value="chat">General inquiry</option>
            </select>
          </div>

          <div className="mb-5">
            <label className="flex items-center gap-2 cursor-pointer text-sm font-normal text-[#1a1a1f]">
              <input
                type="checkbox"
                checked={formData.terms}
                onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                className="w-4 h-4"
              />
              I accept the terms and conditions
            </label>
          </div>

          <p className={`text-sm mb-2 min-h-[1.25rem] ${formSuccess ? "text-emerald-600" : "text-red-600"}`}>
            {formSuccess ? "Thanks! I'll get back to you soon." : formError}
          </p>

          <button
            type="submit"
            className="px-6 py-3 text-base font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Submit
          </button>
        </form>

        <div className="flex flex-wrap gap-6">
          <Link
            href="https://www.linkedin.com/in/dhananjaytyagi/"
            target="_blank"
            rel="noopener"
            className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Connect on LinkedIn
          </Link>
          <Link
            href="https://github.com/DJ1505"
            target="_blank"
            rel="noopener"
            className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="mailto:dhananjaykumartyagi@gmail.com"
            className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Email me
          </Link>
        </div>
      </div>
    </section>
  )
}
