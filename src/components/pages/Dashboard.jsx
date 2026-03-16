import { useState } from "react";
import Card from "../moleculs/Card";
import Footer from "../moleculs/Footer";

export default function Dashboard({ onExplore, onSeeDetail }) {
    // Data dummy sesuai aset gambar yang kamu miliki
    const [courses, setCourses] = useState([
        {
            id: 1,
            title: "Big 4 Auditor Financial Analyst",
            desc: "Mulai transformasi dengan instruktur profesional dan harga yang terjangkau",
            price: "300.000",
            imageUrl: "/Images/Gambar-1-Beranda.png",
            mentorName: "Jenna Ortega",
            mentorRole: "Senior Accountant di Gojek",
            rating: "4.9",
            reviews: "120"
        },
        {
            id: 2,
            title: "Big 4 Auditor Financial Analyst",
            desc: "Bikin tampilan website modern tanpa ribet pakai CSS manual",
            price: "300.000",
            imageUrl: "/Images/Gambar-2-Beranda.png",
            mentorName: "Jenna Ortega",
            mentorRole: "Senior Accountant di Gojek",
            rating: "4.9",
            reviews: "120"
        },
        {
            id: 3,
            title: "Big 4 Auditor Financial Analyst",
            desc: "Gabungkan kekuatan backend Laravel dan Frontend react",
            price: "300.000",
            imageUrl: "/Images/Gambar-3-Beranda.png",
            mentorName: "Jenna Ortega",
            mentorRole: "Senior Accountant di Gojek",
            rating: "4.9",
            reviews: "120"
        },
        {
            id: 4,
            title: "Big 4 Auditor Financial Analyst",
            desc: "Optimalkan workflow auditing dengan alat bantu digital terbaru",
            price: "300.000",
            imageUrl: "/Images/Gambar-4-Beranda.png",
            mentorName: "Jenna Ortega",
            mentorRole: "Senior Accountant di Gojek",
            rating: "4.9",
            reviews: "12"
        },
        {
            id: 5,
            title: "Big 4 Auditor Financial Analyst",
            desc: "Belajar manajemen risiko keuangan langsung dari praktisinya",
            price: "300.000",
            imageUrl: "/Images/Gambar-5-Beranda.png",
            mentorName: "Jenna Ortega",
            mentorRole: "Senior Accountant di Gojek",
            rating: "4.9",
            reviews: "12"
        },
        {
            id: 6,
            title: "Big 4 Auditor Financial Analyst",
            desc: "Kuasai pelaporan keuangan standar internasional (IFRS)",
            price: "300.000",
            imageUrl: "/Images/Gambar-6-Beranda.png",
            mentorName: "Jenna Ortega",
            mentorRole: "Senior Accountant di Gojek",
            rating: "4.9",
            reviews: "12"
        }
    ]);

    // --- LOGIKA CRUD ---
    const handleDelete = (id) => {
        if (window.confirm("Yakin ingin menghapus kursus ini?")) {
            setCourses(courses.filter(course => course.id !== id));
        }
    };

    const handleAdd = () => {
        const newCourse = {
            id: Date.now(),
            title: "Kursus Baru VideoBelajar",
            desc: "Deskripsi kursus baru yang menarik untuk dipelajari",
            price: "250.000",
            imageUrl: "/Images/Gambar-7-Beranda.png",
            mentorName: "Mentor Baru",
            mentorRole: "Expert di Bidangnya",
            rating: "5.0",
            reviews: "1"
        };
        setCourses([newCourse, ...courses]);
    };

    const handleUpdate = (id) => {
        const currentCourse = courses.find(c => c.id === id);
        const newTitle = prompt("Edit Judul Kursus:", currentCourse.title);
        if (newTitle) {
            setCourses(courses.map(course =>
                course.id === id ? { ...course, title: newTitle } : course
            ));
        }
    };

    return (
        <div className="w-full bg-white">
            <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 space-y-12">

                {/* 1. HERO BANNER SECTION (FIXED: GELAP & TEKS TENGAH) */}
                <section className="relative w-full h-[350px] md:h-[450px] rounded-3xl overflow-hidden shadow-2xl">
                    <img
                        src="/Images/Background Image-Beranda-Hero Atas.jpg"
                        alt="Hero Banner"
                        className="w-full h-full object-cover"
                    />
                    {/* Overlay Hitam Lebih Gelap (bg-black/60) & Teks Tengah Sempurna */}
                    <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center px-10 text-white text-center space-y-5">
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-4xl tracking-tight">
                            Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
                        </h1>
                        <p className="text-gray-100 max-w-2xl text-lg md:text-xl font-medium">
                            Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.
                        </p>
                        <button
                            onClick={onExplore}
                            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg active:scale-95 mt-4"
                        >
                            Temukan Video Course untuk Dipelajari
                        </button>
                    </div>
                </section>

                {/* 2. JUDUL & TOMBOL AKSI */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">Koleksi Video Pembelajaran Unggulan</h2>
                        <p className="text-gray-500 mt-1 font-medium">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={handleAdd}
                            className="bg-[#3ECF4C] hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md active:scale-95"
                        >
                            + Tambah Kursus
                        </button>
                        <button
                            onClick={onExplore}
                            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md active:scale-95"
                        >
                            Lihat Semua
                        </button>
                    </div>
                </div>

                {/* 3. FILTER TABS */}
                <div className="flex gap-10 border-b border-gray-100 overflow-x-auto pb-4 scrollbar-hide">
                    {["Semua Kelas", "Pemasaran", "Desain", "Pengembangan Diri", "Bisnis"].map((tab, index) => (
                        <button
                            key={index}
                            className={`whitespace-nowrap text-sm font-bold transition-all ${index === 0
                                ? "text-orange-500 border-b-4 border-orange-500 pb-4"
                                : "text-gray-400 hover:text-gray-800 pb-4"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* 4. COURSE GRID (3 KOLOM) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {courses.map((course) => (
                        <div key={course.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                            <div className="flex-grow cursor-pointer" onClick={() => {
                                console.log("Card diklik:", course.title);
                                onSeeDetail(course);
                            }}>
                                <Card
                                    title={course.title}
                                    description={course.desc}
                                    price={course.price}
                                    imageUrl={course.imageUrl}
                                    mentorName={course.mentorName}
                                    mentorRole={course.mentorRole}
                                    rating={course.rating}
                                    reviews={course.reviews}
                                />
                            </div>

                            {/* TOMBOL MANAGEMENT (EDIT/HAPUS) */}
                            <div className="p-5 grid grid-cols-2 gap-4 bg-gray-50/50 border-t border-gray-50">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleUpdate(course.id)
                                    }}
                                    className="bg-white text-blue-600 py-2.5 rounded-xl text-xs font-black hover:bg-blue-600 hover:text-white transition-all border border-blue-100 shadow-sm"
                                >
                                    EDIT
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(course.id)
                                    }}
                                    className="bg-white text-red-600 py-2.5 rounded-xl text-xs font-black hover:bg-red-600 hover:text-white transition-all border border-red-100 shadow-sm"
                                >
                                    HAPUS
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 5. NEWSLETTER SECTION */}
                <div className="relative w-full rounded-[40px] overflow-hidden mt-20 min-h-[350px] flex items-center justify-center shadow-2xl">
                    <div className="absolute inset-0">
                        <img
                            src="/Images/Background-Images-Newsletter.jpg"
                            alt="Newsletter Background"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/70"></div> {/* Newsletter juga dibuat lebih gelap */}
                    </div>

                    <div className="relative z-10 w-full max-w-2xl px-8 text-center text-white space-y-8">
                        <div className="space-y-3">
                            <h4 className="text-orange-400 uppercase tracking-[0.3em] text-xs font-black">Newsletter</h4>
                            <h2 className="text-3xl md:text-5xl font-black">Mau Belajar Lebih Banyak?</h2>
                            <p className="text-gray-300 text-sm md:text-lg font-medium">
                                Daftarkan email kamu untuk mendapatkan info kursus terbaru, promo menarik, dan tips belajar gratis setiap minggunya!
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                            <input
                                type="email"
                                placeholder="Masukkan Emailmu"
                                className="flex-grow px-6 py-4 rounded-2xl text-gray-900 outline-none focus:ring-4 focus:ring-orange-500/50 font-medium"
                            />
                            <button className="bg-[#FFBD3A] hover:bg-orange-500 text-white font-black px-10 py-4 rounded-2xl transition-all shadow-lg active:scale-95">
                                SUBSCRIBE
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}