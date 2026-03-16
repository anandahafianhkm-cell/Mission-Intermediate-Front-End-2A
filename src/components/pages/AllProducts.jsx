import { useState } from "react";
import { initialCourses } from "../../data/courses";
import Card from "../moleculs/Card";
import Footer from "../moleculs/Footer";


export default function AllProducts() {
    const [courses, setcourses] = useState(initialCourses);

    //--Fungsi State untuk Filter
    const [isOpen, setIsOpen] = useState(true);
    const [openHarga, setOpenHarga] = useState(true);
    const [openDuration, setOpenDuration] = useState(true);


    const [selectedFilters, setSelectedFilters] = useState([]);




    //--Fungsi Reset
    const handleReset = () => {
        setSelectedFilters([]);
    };

    //--Fungsi CheckBox
    const handleToggleFilter = (filterName) => {
        if (selectedFilters.includes(filterName)) {
            setSelectedFilters(selectedFilters.filter(item => item !== filterName));
        } else {
            setSelectedFilters([...selectedFilters, filterName]);
        }
    }

    //---Fungsi  CRUD
    //--Fungsi Delete
    const handleDelete = (id) => {
        if (window.confirm("Yakin ingin menghapus kursus ini?")) {
            setcourses(courses.filter(course => course.id !== id));
        }
    };

    //Fungsi Add
    const handleAdd = () => {
        const newCourse = {
            id: Date.now(),
            title: "Kursus baru react JS",
            desc: "Desc baru react JS",
            imageUrl: "https://via.placeholder.com/300x160",
            mentorName: "Mentor nama baru react JS",
            mentorRole: "Mentor role baru react JS",
            rating: "5.0",
            reviews: "1"
        };
        setcourses([newCourse, ...courses])
    };

    //Fungsi Update
    const handleUpdate = (id) => {
        const currentCourse = courses.find(c => c.id === id);
        const newTitle = prompt("Edit Judul Kursus:", currentCourse.title);
        if (newTitle) {
            setcourses(courses.map(c => c.id === id ? { ...c, title: newTitle } : c));
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">

            <div className="max-w-7xl mx-auto px-4 md:px-10 py-10">
                {/* Header Judul */}
                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-3xl font-bold text-gray-800">Koleksi Video Pembalajaran Unggulan</h1>
                    <p className="text-gray-600">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami</p>
                </div>


                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sisi Kiri: Sidebar Filter */}
                    <aside className="w-full md:w-1/4 space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between px-4 py-3">
                                <h3 className="font-bold  text-lg text-gray-800">Filter</h3>
                                <button onClick={handleReset} className="text-[#F6491F] font-bold hover:text-[#28B380] transition-colors pr-0">
                                    Reset
                                </button>
                            </div>


                            <div className="space-y-4">

                                {/* Bidang Studi */}
                                <div className="border border-gray-300 p-2">
                                    <div className="flex items-center justify-between cursor-pointer mb-2" onClick={() => setIsOpen(!isOpen)}>
                                        <p className="font-semibold text-sm text-[#28B380]">Bidang Studi</p>
                                        <span className={`text-[15px] text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>▲</span>
                                    </div>
                                    {isOpen && (
                                        <div className="mt-4 space-y-2">
                                            {
                                                ["Pemasaran", "Digital & Teknologi", "Pengembangan Diri", "Bisnis Manajemen"].map(cat => (<label key={cat} className="flex items-center gap-3 text-sm text-gray-600 mb-2 cursor-pointer hover:text-orange-500">
                                                    <input type="checkbox" className="accent-orange-500 w-4 h-4" checked={selectedFilters.includes(cat)} onChange={() => handleToggleFilter(cat)} /> {cat}
                                                </label>
                                                ))
                                            }
                                        </div>
                                    )}
                                </div>

                                {/* Harga */}
                                <div className="border border-gray-300 p-2">
                                    <div className="flex items-center justify-between cursor-pointer mb-2" onClick={() => setOpenHarga(!openHarga)}>
                                        <p className="font-semibold text-sm text-[#28B380]">Harga</p>
                                        <span className={`text-[15px] text-gray-400 transition-transform duration-300 ${openHarga ? "rotate-180" : ""}`}>▲</span>
                                    </div>
                                    {openHarga && (
                                        <div className="mt-4 space-y-2">
                                            {["Pemasaran", "Digital & Teknologi", "Pengembangan Diri", "Bisnis Manajemen"].map(price => (<label key={price} className="flex items-center gap-3 text-sm text-gray-600 mb-2 cursor-pointer hover:text-orange-500">
                                                <input type="checkbox" className="accent-orange-500 w-4 h-4" checked={selectedFilters.includes(price)} onChange={() => handleToggleFilter(price)} /> {price}
                                            </label>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Durasi */}
                                <div className="border border-gray-300 p-2">
                                    <div className="flex items-center justify-between cursor-pointer mb-2" onClick={() => setOpenDuration(!openDuration)}>
                                        <p className="font-semibold text-sm mb-3 text-[#28B380]">Durasi</p>
                                        <span className={`text-[15px] text-gray-400 transition-transform duration-300 ${openDuration ? "rotate-180" : ""}`}>▲</span>
                                    </div>
                                    {openDuration && (
                                        <div className="mt-4 space-y-2">
                                            {["Kurang dari 4 Jam", "4 - 8 Jam", "Lebih dari 8 Jam"].map(duration => (<label key={duration} className="flex items-center gap-3 text-sm text-gray-600 mb-2 cursor-pointer hover:text-orange-500">
                                                <input type="checkbox" className="accent-orange-500 w-4 h-4" /> {duration}
                                            </label>
                                            ))}
                                        </div>
                                    )}

                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Sisi Kanan: Grid Kartu */}
                    <main className="flex-grow">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                            {courses.map((course) => (
                                <div key={course.id} className="flex flex-col h-full bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex-grow">
                                        <Card {...course} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 p-4 pt-0">
                                        <button onClick={() => handleUpdate(course.id)} className="bg-blue-50 text-blue-600 py-2 rounded-lg text-xs font-bold hover:bg-blue-500 hover:text-white transition-all">
                                            Edit
                                        </button>
                                        <button onClick={() => handleDelete(course.id)} className="bg-red-50 text-red-600 py-2 rounded-lg text-xs font-bold hover:bg-red-500 hover:text-white transition-all">
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>

            <Footer />

        </div>
    )
}
