"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInquiries()
  }, [])

  const fetchInquiries = async () => {
    try {
      const res = await fetch("/api/inquiries")
      const data = await res.json()
      setInquiries(data.inquiries || [])
    } catch (error) {
      console.error("Failed to fetch inquiries:", error)
    } finally {
      setLoading(false)
    }
  }

  const exportCSV = () => {
    if (inquiries.length === 0) return

    const headers = Object.keys(inquiries[0])
    const csv = [
      headers.join(","),
      ...inquiries.map((inquiry) =>
        headers
          .map((header) => {
            const value = inquiry[header]
            if (typeof value === "string" && value.includes(",")) {
              return `"${value}"`
            }
            return value
          })
          .join(","),
      ),
    ].join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `inquiries-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost">← Back</Button>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Inquiry Submissions</h1>
          <Button onClick={exportCSV} disabled={inquiries.length === 0}>
            Export CSV
          </Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center text-slate-600">Loading...</div>
        ) : inquiries.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-slate-600 mb-4">No inquiries yet</p>
            <Link href="/form">
              <Button>Create Your First Inquiry</Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-slate-600">Total submissions: {inquiries.length}</div>
            <div className="grid gap-4">
              {inquiries.map((inquiry, index) => (
                <Card key={index} className="p-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <h3 className="font-semibold text-slate-900">{inquiry.fullName}</h3>
                      <p className="text-sm text-slate-600">{inquiry.email}</p>
                      <p className="text-sm text-slate-600">{inquiry.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">Service</p>
                      <p className="text-slate-600">{inquiry.service}</p>
                      <p className="text-sm font-medium text-slate-700 mt-2">Budget</p>
                      <p className="text-slate-600">{inquiry.budget}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-700">Lead Score</p>
                      <div
                        className={`text-2xl font-bold ${
                          inquiry.leadScore >= 15
                            ? "text-red-600"
                            : inquiry.leadScore >= 8
                              ? "text-orange-500"
                              : "text-blue-500"
                        }`}
                      >
                        {inquiry.leadScore}
                      </div>
                      <p className="text-sm text-slate-600">{inquiry.leadCategory}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <p className="text-sm text-slate-600">
                      <strong>Project:</strong> {inquiry.projectDescription}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
