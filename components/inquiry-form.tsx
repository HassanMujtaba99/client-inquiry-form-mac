"use client"

import { useState } from "react"
import { Send, CheckCircle } from "lucide-react"

const InquiryForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    projectDescription: "",
    timeline: "",
    budget: "",
    previousExperience: "",
    successDefinition: "",
    referralSource: "",
    additionalNotes: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [leadScore, setLeadScore] = useState(0)
  const [leadCategory, setLeadCategory] = useState("")
  const [loading, setLoading] = useState(false)

  const calculateLeadScore = (data) => {
    let score = 0

    if (data.budget === "1M+") score += 5
    else if (data.budget === "500k-1M") score += 4
    else if (data.budget === "250k-500k") score += 3
    else if (data.budget === "100k-250k") score += 2
    else if (data.budget === "under-100k") score += 1
    else if (data.budget === "need-help") score += 1

    if (data.timeline === "asap") score += 4
    else if (data.timeline === "2-4weeks") score += 3
    else if (data.timeline === "1-2months") score += 2
    else if (data.timeline === "2-3months") score += 1
    else if (data.timeline === "flexible") score += 1
    else if (data.timeline === "exploring") score += 0

    if (data.previousExperience === "multiple") score += 3
    else if (data.previousExperience === "once-twice") score += 2
    else if (data.previousExperience === "first-time") score += 1
    else if (data.previousExperience === "professional") score += 3

    if (data.service === "multiple") score += 3

    if (data.successDefinition && data.successDefinition.length > 50) score += 2

    if (["referral", "previous-client", "nic-community"].includes(data.referralSource)) {
      score += 3
    }

    return score
  }

  const getLeadCategory = (score) => {
    if (score >= 15) return { category: "HOT", color: "text-red-600", action: "Callback within 4 hours" }
    if (score >= 8) return { category: "WARM", color: "text-orange-500", action: "Response within 24 hours" }
    return { category: "COLD", color: "text-blue-500", action: "Nurture sequence" }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const score = calculateLeadScore(formData)
      const category = getLeadCategory(score)

      setLeadScore(score)
      setLeadCategory(category)

      const submissionData = {
        ...formData,
        leadScore: score,
        leadCategory: category.category,
        timestamp: new Date().toISOString(),
      }

      await fetch(
        "https://script.google.com/macros/s/AKfycbzIDz2Tbj7HYrG321xxay-vy_dd8HeDf9_SgBkd2flXUlVCxblEPoK5bJi00d4AfsPFxA/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionData),
        },
      )

      console.log("Form submitted successfully")
      setSubmitted(true)
    } catch (error) {
      console.error("Submission error:", error)
      // Still show success to user since no-cors doesn't return response
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h2>
          <p className="text-xl text-gray-700 mb-6">We've received your inquiry and will be in touch shortly.</p>

          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="text-sm text-gray-600 mb-2">Your Lead Score</div>
            <div className={`text-4xl font-bold ${leadCategory.color} mb-2`}>
              {leadScore} points - {leadCategory.category} LEAD
            </div>
            <div className="text-gray-700">{leadCategory.action}</div>
          </div>

          <div className="space-y-4 text-left bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900">What happens next?</h3>
            <ul className="space-y-2 text-gray-700">
              {leadScore >= 15 && (
                <>
                  <li>✓ Our senior team member will call you within 4 hours</li>
                  <li>✓ We'll discuss your project vision and requirements</li>
                  <li>✓ You'll receive a tailored proposal within 48 hours</li>
                </>
              )}
              {leadScore >= 8 && leadScore < 15 && (
                <>
                  <li>✓ Our team will review your project details</li>
                  <li>✓ You'll receive a response within 24 hours</li>
                  <li>✓ We'll schedule a discovery call to understand your needs</li>
                </>
              )}
              {leadScore < 8 && (
                <>
                  <li>✓ We'll send you relevant case studies and resources</li>
                  <li>✓ You'll receive helpful information about your project type</li>
                  <li>✓ Our team will reach out within 2-3 business days</li>
                </>
              )}
            </ul>
          </div>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 text-blue-600 hover:text-blue-700 font-medium"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Client Inquiry Form</h1>
          <p className="text-xl text-gray-300">Tell us about your project and we'll get back to you soon.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
              Contact Information
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Company/Organization</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
                  placeholder="Your company name"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">Project Details</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">What service do you need? *</label>
                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition bg-white"
                >
                  <option value="">Select a service...</option>
                  <option value="video-corporate">Video Production (Corporate/Commercial)</option>
                  <option value="video-event">Video Production (Event Coverage)</option>
                  <option value="photography">Photography (Product/Corporate/Event)</option>
                  <option value="live-production">Event Coverage (Live Production)</option>
                  <option value="post-production">Post-Production & Editing</option>
                  <option value="multiple">Multiple Services</option>
                  <option value="consultation">Not Sure Yet - Need Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Brief project description *</label>
                <p className="text-sm text-gray-500 mb-2">
                  What's keeping you up at night? Help us understand what you're creating and why.
                </p>
                <textarea
                  name="projectDescription"
                  required
                  value={formData.projectDescription}
                  onChange={handleChange}
                  maxLength="500"
                  rows="4"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition resize-none"
                  placeholder="Describe your project..."
                />
                <div className="text-right text-sm text-gray-400 mt-1">{formData.projectDescription.length}/500</div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  When do you need this delivered? *
                </label>
                <select
                  name="timeline"
                  required
                  value={formData.timeline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition bg-white"
                >
                  <option value="">Select timeline...</option>
                  <option value="asap">ASAP (within 2 weeks)</option>
                  <option value="2-4weeks">2-4 weeks</option>
                  <option value="1-2months">1-2 months</option>
                  <option value="2-3months">2-3 months</option>
                  <option value="flexible">3+ months / Flexible</option>
                  <option value="exploring">Just exploring for now</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
              Budget & Experience
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  What's your estimated budget range? *
                </label>
                <select
                  name="budget"
                  required
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition bg-white"
                >
                  <option value="">Select budget range...</option>
                  <option value="under-100k">Under $100,000</option>
                  <option value="100k-250k">$100,000 - $250,000</option>
                  <option value="250k-500k">$250,000 - $500,000</option>
                  <option value="500k-1M">$500,000 - $1,000,000</option>
                  <option value="1M+">$1,000,000+</option>
                  <option value="need-help">Need help determining budget</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Previous experience with similar projects? *
                </label>
                <div className="space-y-3">
                  {[
                    { value: "multiple", label: "Yes, multiple times" },
                    { value: "once-twice", label: "Yes, once or twice" },
                    { value: "first-time", label: "No, this is our first time" },
                    { value: "professional", label: "I am a professional in this field" },
                  ].map((option) => (
                    <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="previousExperience"
                        value={option.value}
                        required
                        checked={formData.previousExperience === option.value}
                        onChange={handleChange}
                        className="w-5 h-5 text-blue-600"
                      />
                      <span className="text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-200">
              Additional Information
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  What does success look like for this project?
                </label>
                <textarea
                  name="successDefinition"
                  value={formData.successDefinition}
                  onChange={handleChange}
                  maxLength="300"
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition resize-none"
                  placeholder="Tell us what winning looks like..."
                />
                <div className="text-right text-sm text-gray-400 mt-1">{formData.successDefinition.length}/300</div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">How did you hear about us? *</label>
                <select
                  name="referralSource"
                  required
                  value={formData.referralSource}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition bg-white"
                >
                  <option value="">Select source...</option>
                  <option value="google">Google Search</option>
                  <option value="social">Social Media</option>
                  <option value="referral">Referral from someone</option>
                  <option value="previous-client">I'm a previous client</option>
                  <option value="nic-community">Community/Network Event</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Anything else we should know?</label>
                <textarea
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition resize-none"
                  placeholder="Any additional details or questions..."
                />
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-4 px-8 rounded-lg hover:from-blue-700 hover:to-blue-800 transition transform hover:scale-[1.02] shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{loading ? "Submitting..." : "Submit Inquiry"}</span>
              {!loading && <Send className="w-5 h-5" />}
            </button>
          </div>
        </form>

        <div className="text-center mt-8 text-gray-400 text-sm">
          <p>We typically respond within 24 hours</p>
        </div>
      </div>
    </div>
  )
}

export default InquiryForm
