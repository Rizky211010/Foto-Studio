"use client"

import React, { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Camera, ChevronRight, Heart, ImageIcon, Menu, MessageSquare, Package, Star, Users, X } from "lucide-react"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedPackage, setSelectedPackage] = useState("basic")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [user, setUser] = useState<{ name?: string; email: string } | null>(null)

  // Handle navigation
  const navigateTo = (section: string) => {
    setActiveSection(section)
    setMobileMenuOpen(false)
    window.scrollTo(0, 0)
  }

  // Handle login submit
  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.elements.namedItem("email") as HTMLInputElement).value
    setUser({ email })
    alert("Login berhasil")
    setActiveSection("home")
  }

  // Handle registration submit
  const handleRegisterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.elements.namedItem("name") as HTMLInputElement).value
    const email = (form.elements.namedItem("email") as HTMLInputElement).value
    setUser({ name, email })
    alert("Pendaftaran berhasil")
    setActiveSection("home")
  }

  // Handle logout
  const handleLogout = () => {
    setUser(null)
    setActiveSection("home")
  }

  // Handle form submission
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Booking submitted! We'll contact you soon to confirm your appointment.")
  }

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  // Portfolio images
  const portfolioImages = [
    {
      id: 1,
      category: "wedding",
      src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&h=600&fit=crop",
      title: "Pernikahan di Pantai Bunaken",
    },
    {
      id: 2,
      category: "prewedding",
      src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=800&h=600&fit=crop",
      title: "Pra-Pernikahan di Bukit Manado",
    },
    {
      id: 3,
      category: "portrait",
      src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=600&fit=crop",
      title: "Potret Studio Profesional",
    },
    {
      id: 4,
      category: "product",
      src: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=800&h=600&fit=crop",
      title: "Fotografi Produk Lokal",
    },
    {
      id: 5,
      category: "wedding",
      src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop",
      title: "Resepsi Pernikahan Tradisional",
    },
    {
      id: 6,
      category: "portrait",
      src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=600&fit=crop",
      title: "Potret Keluarga",
    },
    {
      id: 7,
      category: "prewedding",
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop",
      title: "Pra-Pernikahan di Kota Manado",
    },
    {
      id: 8,
      category: "product",
      src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=600&fit=crop",
      title: "Fotografi Kuliner Manado",
    },
  ]

  // Services data
  const services = [
    {
      icon: <Heart className="h-10 w-10 text-blue-600" />,
      title: "Fotografi Pernikahan",
      description: "Abadikan hari istimewa Anda dengan layanan fotografi pernikahan profesional kami.",
    },
    {
      icon: <Users className="h-10 w-10 text-blue-600" />,
      title: "Sesi Pra-Pernikahan",
      description: "Ciptakan kenangan indah sebelum hari besar Anda dengan pemotretan pra-pernikahan kami.",
    },
    {
      icon: <Camera className="h-10 w-10 text-blue-600" />,
      title: "Fotografi Potret",
      description: "Potret profesional untuk individu, keluarga, dan kebutuhan korporat.",
    },
    {
      icon: <Package className="h-10 w-10 text-blue-600" />,
      title: "Fotografi Produk",
      description: "Pamerkan produk Anda dengan fotografi profesional berkualitas tinggi.",
    },
  ]

  // Testimonials data
  const testimonials = [
    {
      name: "Sarah & John",
      role: "Klien Pernikahan",
      content:
        "Foto dari hari pernikahan kami benar-benar menakjubkan! Fotografer menangkap semua momen spesial dan emosi dengan sempurna. Kami tidak bisa lebih bahagia!",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Michael T.",
      role: "Klien Potret",
      content:
        "Saya membutuhkan foto headshot profesional untuk bisnis saya, dan hasilnya melebihi ekspektasi saya. Fotografer membuat saya merasa nyaman dan foto-foto terlihat alami dan profesional.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Lisa & David",
      role: "Klien Pra-Pernikahan",
      content:
        "Fotoshoot pra-pernikahan kami adalah pengalaman yang sangat menyenangkan! Fotografer kreatif dan membantu kami merasa tenang. Foto-foto indah dan kami menerima banyak pujian.",
      avatar: "/placeholder.svg?height=100&width=100",
    },
  ]

  // FAQ data
  const faqs = [
    {
      question: "Berapa lama sebelumnya saya harus memesan?",
      answer:
        "Kami merekomendasikan memesan setidaknya 3-6 bulan sebelumnya untuk fotografi pernikahan, dan 2-4 minggu untuk sesi lainnya. Tanggal populer dapat terisi dengan cepat, terutama selama musim pernikahan.",
    },
    {
      question: "Apa kebijakan pembayaran Anda?",
      answer:
        "Kami memerlukan deposit 30% untuk mengamankan tanggal booking Anda, dengan sisa saldo dibayar satu minggu sebelum sesi. Kami menerima transfer bank, kartu kredit, dan pembayaran digital.",
    },
    {
      question: "Berapa lama sampai saya menerima foto?",
      answer:
        "Untuk pernikahan, Anda akan menerima foto yang telah diedit dalam 4-6 minggu. Untuk sesi potret dan produk, waktu pengiriman biasanya 1-2 minggu. Kami akan memberikan beberapa gambar pratinjau dalam 48 jam setelah sesi.",
    },
    {
      question: "Apakah Anda melakukan perjalanan untuk pemotretan?",
      answer:
        "Ya, kami melakukannya! Kami tersedia untuk pernikahan destinasi dan pemotretan. Biaya perjalanan mungkin berlaku tergantung pada lokasi dan durasi perjalanan.",
    },
    {
      question: "Apa yang terjadi jika hujan saat sesi outdoor saya?",
      answer:
        "Kami memantau cuaca dengan cermat dan akan menghubungi Anda jika ada masalah. Kami dapat menjadwalkan ulang tanpa biaya tambahan atau beralih ke lokasi indoor jika tersedia.",
    },
  ]

  // Packages data
  const packages = [
    {
      id: "basic",
      name: "Paket Dasar",
      price: "Rp 2,500,000",
      features: [
        "4 jam coverage",
        "1 fotografer",
        "100+ foto digital yang diedit",
        "Galeri online",
        "5 foto cetak (8×10)",
      ],
    },
    {
      id: "premium",
      name: "Paket Premium",
      price: "Rp 5,000,000",
      features: [
        "8 jam coverage",
        "2 fotografer",
        "300+ foto digital yang diedit",
        "Galeri online",
        "Album foto custom",
        "10 foto cetak (8×10)",
      ],
    },
    {
      id: "custom",
      name: "Paket Custom",
      price: "Hubungi untuk harga",
      features: [
        "Jam coverage yang disesuaikan",
        "Beberapa fotografer tersedia",
        "Foto digital yang diedit tanpa batas",
        "Galeri online",
        "Opsi album foto custom",
        "Opsi paket cetak",
        "Opsi highlight video",
      ],
    },
  ]

  // Render the appropriate section based on activeSection
  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return (
          <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
              {/* Background Image with Next.js Image for optimization */}
              <div className="absolute inset-0 bg-cover bg-center">
                <Image
                  src="/begraund.png"
                  alt="Studio Background"
                  fill
                  priority
                  className="object-cover"
                  quality={90}
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="relative z-10 text-center px-4 max-w-4xl mx-auto"
              >
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Abadikan Momen Sempurna Anda</h1>
                <p className="text-xl text-white/90 mb-8">
                  Layanan fotografi profesional untuk pernikahan, potret, dan acara spesial
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-amber-500 hover:bg-amber-600 text-white"
                    onClick={() => navigateTo("booking")}
                  >
                    Pesan Sekarang
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-white text-white hover:bg-white/10"
                    onClick={() => navigateTo("portfolio")}
                  >
                    Lihat Portofolio
                  </Button>
                </div>
              </motion.div>
            </section>

            {/* Services Section */}
            <section className="py-16 px-4 max-w-7xl mx-auto">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="text-center mb-16"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Layanan Fotografi Kami</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Kami menawarkan berbagai layanan fotografi profesional untuk menangkap momen spesial Anda
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    variants={fadeIn}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="mb-4">{service.icon}</div>
                    <h3 className="text-xl font-semibold mb-2 text-slate-800">{service.title}</h3>
                    <p className="text-slate-600">{service.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            {/* Portfolio Preview Section */}
            <section className="py-16 px-4 bg-slate-50">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="text-center mb-16 max-w-7xl mx-auto"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Portofolio Kami</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Lihat karya terbaru kami dan rasakan kualitas yang kami berikan
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto"
              >
                {portfolioImages.slice(0, 4).map((image) => (
                  <motion.div key={image.id} variants={fadeIn} className="relative overflow-hidden rounded-lg group">
                    <img
                      src={image.src || "/placeholder.svg"}
                      alt={image.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-4 w-full">
                        <h3 className="text-white font-medium">{image.title}</h3>
                        <p className="text-white/80 text-sm capitalize">{image.category}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <div className="text-center mt-10">
                <Button onClick={() => navigateTo("portfolio")} className="bg-blue-600 hover:bg-blue-700">
                  Lihat Semua Karya <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 px-4 max-w-7xl mx-auto">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="text-center mb-16"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Testimoni Klien</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Jangan hanya percaya kata kami - dengarkan apa yang klien kami katakan
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {testimonials.map((testimonial, index) => (
                  <motion.div key={index} variants={fadeIn} className="bg-white rounded-xl shadow-md p-6 relative">
                    <div className="mb-4 text-amber-500">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-700 mb-6">"{testimonial.content}"</p>
                    <div className="flex items-center">
                      <img
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                      />
                      <div>
                        <h4 className="font-semibold text-slate-800">{testimonial.name}</h4>
                        <p className="text-sm text-slate-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4 bg-slate-50">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="text-center mb-16 max-w-7xl mx-auto"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Pertanyaan yang Sering Diajukan</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Temukan jawaban untuk pertanyaan umum tentang layanan fotografi kami
                </p>
              </motion.div>

              <div className="max-w-3xl mx-auto">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left font-medium text-slate-800">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-slate-600">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 bg-blue-600 text-white">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="max-w-7xl mx-auto text-center"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Capture Your Special Moments?</h2>
                <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                  Book your photography session today and let us create beautiful memories together
                </p>
                <Button
                  size="lg"
                  onClick={() => navigateTo("booking")}
                  className="bg-amber-500 hover:bg-amber-600 text-white"
                >
                  Book Your Session Now
                </Button>
              </motion.div>
            </section>
          </div>
        )

      case "portfolio":
        return (
          <div className="py-20 px-4 max-w-7xl mx-auto">
            <motion.div initial="hidden" animate="visible" variants={fadeIn} className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Portofolio Kami</h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Jelajahi koleksi karya fotografi profesional kami
              </p>
            </motion.div>

            <Tabs defaultValue="all" className="mb-12">
              <TabsList className="mx-auto flex justify-center">
                <TabsTrigger value="all">Semua</TabsTrigger>
                <TabsTrigger value="wedding">Pernikahan</TabsTrigger>
                <TabsTrigger value="prewedding">Pra-Pernikahan</TabsTrigger>
                <TabsTrigger value="portrait">Potret</TabsTrigger>
                <TabsTrigger value="product">Produk</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-8">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {portfolioImages.map((image) => (
                    <PortfolioItem key={image.id} image={image} onClick={() => setSelectedImage(image.src)} />
                  ))}
                </motion.div>
              </TabsContent>

              {["wedding", "prewedding", "portrait", "product"].map((category) => (
                <TabsContent key={category} value={category} className="mt-8">
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  >
                    {portfolioImages
                      .filter((image) => image.category === category)
                      .map((image) => (
                        <PortfolioItem key={image.id} image={image} onClick={() => setSelectedImage(image.src)} />
                      ))}
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>

            {/* Image Preview Dialog */}
            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
              <DialogContent className="max-w-4xl p-0 overflow-hidden">
                <div className="relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 z-10 bg-black/20 hover:bg-black/40 text-white"
                    onClick={() => setSelectedImage(null)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                  {selectedImage && (
                    <img
                      src={selectedImage || "/placeholder.svg"}
                      alt="Portfolio preview"
                      className="w-full h-auto max-h-[80vh] object-contain"
                    />
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        )

      case "booking":
        return (
          <div className="py-20 px-4 max-w-7xl mx-auto">
            <motion.div initial="hidden" animate="visible" variants={fadeIn} className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Pesan Sesi Fotografi Anda</h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Isi formulir di bawah ini untuk meminta booking untuk kebutuhan fotografi Anda
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <Card>
                  <CardContent className="pt-6">
                    <form onSubmit={handleBookingSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Nama Lengkap</Label>
                          <Input id="name" placeholder="Nama lengkap Anda" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input id="email" type="email" placeholder="Alamat email Anda" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Nomor Telepon</Label>
                          <Input id="phone" placeholder="Nomor telepon Anda" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="event-type">Jenis Acara</Label>
                          <select
                            id="event-type"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            required
                          >
                            <option value="">Pilih jenis acara</option>
                            <option value="wedding">Pernikahan</option>
                            <option value="pre-wedding">Pra-Pernikahan</option>
                            <option value="portrait">Potret</option>
                            <option value="product">Produk</option>
                            <option value="other">Lainnya</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Pilih Paket</Label>
                        <RadioGroup
                          value={selectedPackage}
                          onValueChange={setSelectedPackage}
                          className="grid grid-cols-1 md:grid-cols-3 gap-4"
                        >
                          {packages.map((pkg) => (
                            <div key={pkg.id} className="relative">
                              <RadioGroupItem value={pkg.id} id={pkg.id} className="sr-only" />
                              <Label
                                htmlFor={pkg.id}
                                className={`flex flex-col h-full p-4 rounded-lg border-2 cursor-pointer ${
                                  selectedPackage === pkg.id
                                    ? "border-blue-600 bg-blue-50"
                                    : "border-gray-200 hover:border-gray-300"
                                }`}
                              >
                                <span className="font-medium text-lg mb-1">{pkg.name}</span>
                                <span className="text-blue-600 font-bold mb-2">{pkg.price}</span>
                                <ul className="text-sm text-gray-600 space-y-1 mt-auto">
                                  {pkg.features.slice(0, 3).map((feature, i) => (
                                    <li key={i} className="flex items-center">
                                      <span className="mr-2 text-blue-600">✓</span>
                                      {feature}
                                    </li>
                                  ))}
                                  {pkg.features.length > 3 && (
                                    <li className="text-blue-600 text-xs">+{pkg.features.length - 3} fitur lainnya</li>
                                  )}
                                </ul>
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>

                      <div className="space-y-2">
                        <Label>Pilih Tanggal</Label>
                        <div className="border rounded-lg p-4">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={setSelectedDate}
                            className="mx-auto"
                            disabled={(date) => date < new Date()}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Informasi Tambahan</Label>
                        <Textarea
                          id="message"
                          placeholder="Ceritakan lebih banyak tentang acara Anda, kebutuhan khusus, atau pertanyaan yang Anda miliki"
                          rows={4}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="file">Unggah Gambar Referensi (Opsional)</Label>
                        <Input id="file" type="file" multiple accept="image/*" />
                        <p className="text-sm text-gray-500">
                          Anda dapat mengunggah gambar referensi untuk membantu kami memahami visi Anda
                        </p>
                      </div>

                      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                        Kirim Permintaan Booking
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                      <MessageSquare className="mr-2 h-5 w-5 text-blue-600" />
                      Informasi Kontak
                    </h3>
                    <div className="space-y-3">
                      <p className="text-sm">
                        <strong className="block">Email:</strong>
                        contact@photostudio-manado.com
                      </p>
                      <p className="text-sm">
                        <strong className="block">Telepon:</strong>
                        +62 812 3456 7890
                      </p>
                      <p className="text-sm">
                        <strong className="block">Alamat Studio:</strong>
                        Jl. Sam Ratulangi No. 88, Manado, Sulawesi Utara 95111
                      </p>
                      <p className="text-sm">
                        <strong className="block">Jam Operasional:</strong>
                        Senin - Sabtu: 9 Pagi - 6 Sore
                        <br />
                        Minggu: Tutup (Kecuali untuk acara)
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                      <ImageIcon className="mr-2 h-5 w-5 text-blue-600" />
                      Detail Paket
                    </h3>
                    {packages.map((pkg) => (
                      <div key={pkg.id} className="mb-4 last:mb-0">
                        <h4 className="font-medium">{pkg.name}</h4>
                        <p className="text-blue-600 font-bold mb-1">{pkg.price}</p>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {pkg.features.map((feature, i) => (
                            <li key={i} className="flex items-center">
                              <span className="mr-2 text-blue-600">✓</span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-semibold mb-4">Proses Booking</h3>
                    <ol className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">
                          1
                        </span>
                        <span>Kirim permintaan booking Anda melalui formulir ini</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">
                          2
                        </span>
                        <span>Kami akan menghubungi Anda dalam 24 jam untuk membahas detail</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">
                          3
                        </span>
                        <span>Bayar deposit 30% untuk mengamankan tanggal booking Anda</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">
                          4
                        </span>
                        <span>Terima konfirmasi booking dengan semua detail</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">
                          5
                        </span>
                        <span>Nikmati sesi fotografi Anda!</span>
                      </li>
                    </ol>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )

      case "login":
        if (user) {
          return (
            <div className="py-20 px-4 max-w-md mx-auto text-center">
              <h1 className="text-3xl font-bold mb-6">Selamat datang kembali{user.name ? `, ${user.name}` : ""}!</h1>
              <p className="mb-6">Anda masuk sebagai {user.email}.</p>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
              >
                Keluar
              </button>
            </div>
          )
        }
        return (
          <div className="py-20 px-4 max-w-md mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-center">Masuk</h1>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block mb-1 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded border border-gray-300 px-3 py-2"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="password" className="block mb-1 font-medium">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  required
                  className="w-full rounded border border-gray-300 px-3 py-2"
                  placeholder="Kata sandi Anda"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Masuk
              </button>
            </form>
          </div>
        )
      case "register":
        if (user) {
          return (
            <div className="py-20 px-4 max-w-md mx-auto text-center">
              <h1 className="text-3xl font-bold mb-6">Selamat datang{user.name ? `, ${user.name}` : ""}!</h1>
              <p className="mb-6">Anda terdaftar dan masuk sebagai {user.email}.</p>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
              >
                Keluar
              </button>
            </div>
          )
        }
        return (
          <div className="py-20 px-4 max-w-md mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-center">Daftar</h1>
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-1 font-medium">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full rounded border border-gray-300 px-3 py-2"
                  placeholder="Nama lengkap Anda"
                />
              </div>
              <div>
                <label htmlFor="email" className="block mb-1 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full rounded border border-gray-300 px-3 py-2"
                  placeholder="anda@contoh.com"
                />
              </div>
              <div>
                <label htmlFor="password" className="block mb-1 font-medium">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  required
                  className="w-full rounded border border-gray-300 px-3 py-2"
                  placeholder="Kata sandi Anda"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Daftar
              </button>
            </form>
          </div>
        )
      default:
        return <div>Page not found</div>
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <a href="#" onClick={() => navigateTo("home")} className="flex items-center">
                <Image 
                  src="/logo.png" 
                  alt="PhotoStudio Logo" 
                  width={40} 
                  height={40}
                  className="h-10 w-10 object-contain"
                />
                <span className="ml-2 text-xl font-bold text-slate-800">PhotoStudio</span>
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                onClick={() => navigateTo("home")}
                className={`text-sm font-medium ${
                  activeSection === "home" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Beranda
              </a>
              <a
                href="#"
                onClick={() => navigateTo("portfolio")}
                className={`text-sm font-medium ${
                  activeSection === "portfolio" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Portofolio
              </a>
              <a
                href="#"
                onClick={() => navigateTo("booking")}
                className={`text-sm font-medium ${
                  activeSection === "booking" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Pesan Sekarang
              </a>
              <a
                href="#"
                onClick={() => navigateTo("login")}
                className={`text-sm font-medium ${
                  activeSection === "login" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Login
              </a>
              <a
                href="#"
                onClick={() => navigateTo("register")}
                className={`text-sm font-medium ${
                  activeSection === "register" ? "text-blue-600" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Daftar
              </a>
              <Button onClick={() => navigateTo("booking")} className="bg-blue-600 hover:bg-blue-700">
                Hubungi Kami
              </Button>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a
                href="#"
                onClick={() => navigateTo("home")}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  activeSection === "home" ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-gray-50"
                }`}
              >
                Beranda
              </a>
              <a
                href="#"
                onClick={() => navigateTo("portfolio")}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  activeSection === "portfolio" ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-gray-50"
                }`}
              >
                Portofolio
              </a>
              <a
                href="#"
                onClick={() => navigateTo("booking")}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  activeSection === "booking" ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-gray-50"
                }`}
              >
                Pesan Sekarang
              </a>
              <a
                href="#"
                onClick={() => navigateTo("booking")}
                className="block px-3 py-2 rounded-md text-base font-medium bg-blue-600 text-white"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>{renderSection()}</main>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Image 
                  src="/logo.png" 
                  alt="PhotoStudio Logo" 
                  width={32} 
                  height={32}
                  className="h-8 w-8 object-contain"
                />
                <span className="ml-2 text-xl font-bold">PhotoStudio</span>
              </div>
              <p className="text-slate-300 text-sm">
                Layanan fotografi profesional untuk semua momen spesial Anda. Kami menangkap kenangan yang bertahan seumur hidup.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" onClick={() => navigateTo("home")} className="text-slate-300 hover:text-white text-sm">
                    Beranda
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={() => navigateTo("portfolio")}
                    className="text-slate-300 hover:text-white text-sm"
                  >
                    Portofolio
                  </a>
                </li>
                <li>
                  <a href="#" onClick={() => navigateTo("booking")} className="text-slate-300 hover:text-white text-sm">
                    Pesan Sekarang
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-slate-300 hover:text-white text-sm">
                    Fotografi Pernikahan
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-300 hover:text-white text-sm">
                    Sesi Pra-Pernikahan
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-300 hover:text-white text-sm">
                    Fotografi Potret
                  </a>
                </li>
                <li>
                  <a href="#" className="text-slate-300 hover:text-white text-sm">
                    Fotografi Produk
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Hubungi Kami</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>Jl. Sam Ratulangi No. 88, Manado</li>
                <li>Sulawesi Utara 95111</li>
                <li>contact@photostudio-manado.com</li>
                <li>+62 812 3456 7890</li>
              </ul>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-slate-300 hover:text-white">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a href="#" className="text-slate-300 hover:text-white">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
                <a href="#" className="text-slate-300 hover:text-white">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-700 text-center text-sm text-slate-400">
            <p>© {new Date().getFullYear()} Rizky Mema. Seluruh hak cipta dilindungi undang-undang.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Portfolio Item Component
function PortfolioItem({ image, onClick }: { image: { src: string; title: string; category?: string }; onClick: () => void }) {
  return (
    <motion.div
      variants={fadeIn}
      className="overflow-hidden rounded-lg shadow-md group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        <img
          src={image.src || "/placeholder.svg"}
          alt={image.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 w-full">
            <h3 className="text-white font-medium">{image.title}</h3>
            {image.category && <p className="text-white/80 text-sm capitalize">{image.category}</p>}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}
