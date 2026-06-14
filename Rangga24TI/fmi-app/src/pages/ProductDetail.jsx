import { useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"

export default function ProductDetail() {
    const { id } = useParams() // Mengambil parameter :id dari URL
    const [product, setProduct] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        axios
            .get(`https://dummyjson.com/products/${id}`)
            .then((response) => {
                if (response.status !== 200) {
                    setError(response.data?.message || "Gagal memuat data")
                    return
                }
                setProduct(response.data)
            })
            .catch((err) => {
                setError(err.message || "Terjadi kesalahan jaringan")
            })
    }, [id]) // Efek ini akan berjalan ulang jika nilai `id` berubah

    if (error) return <div className="text-red-600 p-4 font-medium">Error: {error}</div>
    if (!product) return <div className="p-4 text-gray-500 animate-pulse">Loading detail produk...</div>

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg max-w-lg mx-auto mt-6 border border-gray-100">
            {/* Tombol Kembali */}
            <Link to="/products" className="text-sm text-emerald-600 hover:underline mb-4 inline-block">
                &larr; Kembali ke Daftar Produk
            </Link>

            <img
                src={product.thumbnail}
                alt={product.title}
                className="rounded-xl mb-4 w-full h-64 object-cover bg-gray-50"
            />
            
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{product.title}</h2>
            
            <div className="space-y-1.5 text-sm text-gray-600 mb-4">
                <p><span className="font-medium text-gray-700">Kategori:</span> {product.category}</p>
                <p><span className="font-medium text-gray-700">Brand:</span> {product.brand || "-"}</p>
                <p><span className="font-medium text-gray-700">Deskripsi:</span> {product.description}</p>
            </div>

            <div className="border-t pt-3">
                <p className="text-gray-900 font-bold text-xl">
                    Harga: Rp {(product.price * 15000).toLocaleString('id-ID')}
                </p>
            </div>
        </div>
    )
}