// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import toast, { Toaster } from 'react-hot-toast';
// import DashboardStats from './components/Dashboard/DashboardStats';

// function App() {
//   const [products, setProducts] = useState([]);
//   const [formData, setFormData] = useState({ name: '', price: '', category: 'Electronics', stock: '' });
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');

//   const loadProducts = async () => {
//     try {
//       const response = await axios.get('http://localhost:3000/products');
//       setProducts(response.data);
//     } catch (error) { 
//       console.error("Fetch Error:", error);
//       toast.error("Failed to load products"); 
//     }
//   };

//   useEffect(() => {
//     const initFetch = async () => {
//       await loadProducts();
//     };
//     initFetch();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const payload = {
//       ...formData,
//       price: Number(formData.price),
//       stock: Number(formData.stock)
//     };

//     try {
//       if (editingId) {
//         await axios.put(`http://localhost:3000/products/${editingId}`, payload);
//         toast.success('Product updated successfully!');
//         setEditingId(null);
//       } else {
//         await axios.post('http://localhost:3000/products', payload);
//         toast.success('Product added to inventory!');
//       }
      
//       setFormData({ name: '', price: '', category: 'Electronics', stock: '' });
//       loadProducts();
//     } catch (error) {
//       const msg = error.response?.data?.message || 'Something went wrong';
//       console.error("Submit Error:", error);
//       toast.error(Array.isArray(msg) ? msg[0] : msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEditClick = (product) => {
//     setFormData({ name: product.name, price: product.price, category: product.category, stock: product.stock });
//     setEditingId(product.id);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;
//     try {
//       await axios.delete(`http://localhost:3000/products/${id}`);
//       toast.success('Product deleted');
//       loadProducts();
//     } catch (error) { 
//       console.error("Delete Error:", error);
//       toast.error("Failed to delete"); 
//     }
//   };

//   const filteredProducts = products.filter(p => 
//     p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//     p.category.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-slate-50 font-sans pb-12">
//       <Toaster position="top-right" reverseOrder={false} />

//       <nav className="bg-white shadow-sm border-b border-gray-200 mb-8 py-4 sticky top-0 z-10">
//         <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="bg-linear-to-br from-yellow-400 to-orange-500 p-2 rounded-lg shadow-inner">
//               <span className="text-2xl">🔥</span>
//             </div>
//             <div>
//               <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">ProductHub</h1>
//               <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">Pro Dashboard</p>
//             </div>
//           </div>
          
//           <div className="hidden md:block w-1/3">
//             <input 
//               type="text" 
//               placeholder="Search products..." 
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full bg-gray-100 border border-transparent focus:bg-white focus:border-indigo-500 rounded-full py-2 px-4 outline-none transition-all"
//             />
//           </div>
//         </div>
//       </nav>

//       <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-8">
//         <div className="w-full lg:w-1/3">
//           <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-24">
//             <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
//               {editingId ? '✏️ Edit Product' : '✨ Add New Product'}
//             </h2>
//             <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//               <input type="text" name="name" value={formData.name} onChange={handleChange} required 
//                 className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-gray-50" placeholder="Product Name" />
              
//               <div className="flex gap-4">
//                 <input type="number" name="price" value={formData.price} onChange={handleChange} required 
//                   className="w-1/2 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-gray-50" placeholder="Price (₹)" />
//                 <input type="number" name="stock" value={formData.stock} onChange={handleChange} required 
//                   className="w-1/2 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-gray-50" placeholder="Stock" />
//               </div>

//               <select name="category" value={formData.category} onChange={handleChange}
//                 className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-gray-50">
//                 <option value="Electronics">Electronics</option>
//                 <option value="Clothing">Clothing</option>
//                 <option value="Groceries">Groceries</option>
//                 <option value="Books">Books</option>
//               </select>
              
//               <button type="submit" disabled={loading}
//                 className="mt-2 w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg disabled:opacity-50">
//                 {loading ? 'Saving...' : editingId ? 'Update Product' : 'Add Product'}
//               </button>
              
//               {editingId && (
//                 <button type="button" onClick={() => { setEditingId(null); setFormData({ name: '', price: '', category: 'Electronics', stock: '' }); }}
//                   className="w-full bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-all">
//                   Cancel Edit
//                 </button>
//               )}
//             </form>
//           </div>
//         </div>

//         <div className="w-full lg:w-2/3">
//           <div className="flex justify-between items-end mb-6">
//             <h2 className="text-2xl font-bold text-gray-800">Inventory</h2>
//             <span className="bg-indigo-100 text-indigo-800 text-sm font-bold px-3 py-1 rounded-full">{filteredProducts.length} Items</span>
//           </div>
          
//           {filteredProducts.length === 0 ? (
//             <div className="bg-white p-12 rounded-2xl shadow-sm text-center">
//               <span className="text-4xl mb-4 block">🔍</span>
//               <h3 className="text-lg font-bold text-gray-700">No products found</h3>
//               <p className="text-gray-500">Try changing your search or add a new product.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               {filteredProducts.map((product) => (
//                 <div key={product.id} className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 flex flex-col hover:shadow-lg transition-all">
//                   <div className="h-32 bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center relative">
//                     <span className="text-4xl opacity-50">📦</span>
//                     <span className="absolute top-3 right-3 bg-white text-xs font-bold text-gray-700 px-3 py-1 rounded-full shadow-sm">
//                       {product.category}
//                     </span>
//                   </div>

//                   <div className="p-5 flex flex-col flex-grow">
//                     <h3 className="text-lg font-bold text-gray-800 mb-1">{product.name}</h3>
//                     <p className="text-2xl font-extrabold text-indigo-600 mb-2">₹{product.price}</p>
//                     <p className="text-sm text-gray-500 mb-4">Stock: <span className={product.stock > 0 ? 'text-green-600 font-semibold' : 'text-red-500 font-semibold'}>{product.stock} units</span></p>
                    
//                     <div className="mt-auto pt-4 border-t border-gray-100 flex gap-3">
//                       <button onClick={() => handleEditClick(product)}
//                         className="flex-1 bg-white border border-gray-200 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-50 text-sm">
//                         Edit
//                       </button>
//                       <button onClick={() => handleDelete(product.id)}
//                         className="flex-1 bg-red-50 text-red-600 font-semibold py-2 rounded-lg hover:bg-red-100 text-sm">
//                         Delete
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;


import { useState, useEffect } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

import DashboardStats from './components/Dashboard/DashboardStats';

function App() {

  // =========================
  // 1. STATES
  // =========================

  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Electronics',
    stock: ''
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [backendStatus, setBackendStatus] = useState('checking');


  // =========================
  // 2. FETCH PRODUCTS
  // =========================

const loadProducts = async () => {
  try {
    const response = await axios.get(
      'http://localhost:3000/products'
    );

    setProducts(response.data);

  } catch (error) {
    console.error("Fetch Error:", error);
    toast.error("Failed to load products");
  }
};


  // =========================
  // 3. USE EFFECT
  // =========================

  // useEffect(() => {

  //   loadProducts();

  // }, []);
  useEffect(() => {

  async function fetchProducts() {
    await loadProducts();
  }

  fetchProducts();

}, []);


  // =========================
  // 4. HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  // =========================
  // 5. ADD / UPDATE PRODUCT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    const payload = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock)
    };

    try {

      if (editingId) {

        await axios.put(
          `http://localhost:3000/products/${editingId}`,
          payload
        );

        toast.success('Product updated successfully!');

        setEditingId(null);

      } else {

        await axios.post(
          'http://localhost:3000/products',
          payload
        );

        toast.success('Product added to inventory!');

      }

      setFormData({
        name: '',
        price: '',
        category: 'Electronics',
        stock: ''
      });

      await loadProducts();

    } catch (error) {

      const msg =
        error.response?.data?.message || 'Something went wrong';

      console.error("Submit Error:", error);

      toast.error(
        Array.isArray(msg) ? msg[0] : msg
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================
  // 6. EDIT PRODUCT
  // =========================

  const handleEditClick = (product) => {

    setFormData({
      name: product.name,
      price: product.price,
      category: product.category,
      stock: product.stock
    });

    setEditingId(product.id);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  };


  // // =========================
  // // 7. CANCEL EDIT
  // // =========================

  // const handleCancelEdit = () => {

  //   setEditingId(null);

  //   setFormData({
  //     name: '',
  //     price: '',
  //     category: 'Electronics',
  //     stock: ''
  //   });

  // };


  // =========================
  // 8. DELETE PRODUCT
  // =========================

  const handleDelete = async (id) => {

    if (
      !window.confirm(
        "Are you sure you want to delete this product?"
      )
    ) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:3000/products/${id}`
      );

      toast.success('Product deleted');

      await loadProducts();

    } catch (error) {

      console.error("Delete Error:", error);

      toast.error("Failed to delete");

    }

  };


  // =========================
  // 9. SEARCH FILTER
  // =========================

  const filteredProducts = products.filter((product) => {

    const name = (product.name || '').toLowerCase();

    const category = (product.category || '').toLowerCase();

    const search = searchTerm.toLowerCase();

    return (
      name.includes(search) ||
      category.includes(search)
    );

  });


  // =========================
  // 10. UI
  // =========================

  // return (

  //   <div className="min-h-screen bg-slate-50 font-sans pb-12">

  //     <Toaster
  //       position="top-right"
  //       reverseOrder={false}
  //     />


  //     {/* ================= NAVBAR ================= */}

  //     <nav className="bg-white shadow-sm border-b border-gray-200 py-4 sticky top-0 z-10">

  //       <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">

  //         <div className="flex items-center gap-3">

  //           <div className="bg-linear-to-br from-yellow-400 to-orange-500 p-2 rounded-lg shadow-inner">

  //             <span className="text-2xl">🔥</span>

  //           </div>

  //           <div>

  //             <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">
  //               ProductHub
  //             </h1>

  //             <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">
  //               Pro Dashboard
  //             </p>

  //           </div>

  //         </div>


  //         {/* Search */}

  //         <div className="hidden md:block w-1/3">

  //           <input
  //             type="text"
  //             placeholder="Search products..."
  //             value={searchTerm}
  //             onChange={(e) => setSearchTerm(e.target.value)}
  //             className="w-full bg-gray-100 border border-transparent focus:bg-white focus:border-indigo-500 rounded-full py-2 px-4 outline-none transition-all"
  //           />

  //         </div>

  //       </div>

  //     </nav>


  //     {/* ================= DASHBOARD ================= */}

  //     <section className="max-w-6xl mx-auto px-4 mt-8">

  //       <div className="mb-6">

  //         <h2 className="text-2xl font-bold text-gray-800">
  //           Dashboard Overview
  //         </h2>

  //         <p className="text-sm text-gray-500 mt-1">
  //           Monitor your inventory performance.
  //         </p>

  //       </div>

  //       <DashboardStats products={products} />

  //     </section>


  //     {/* ================= MAIN CONTENT ================= */}

  //     <div className="max-w-6xl mx-auto px-4 flex flex-col lg:flex-row gap-8">


  //       {/* ================= PRODUCT FORM ================= */}

  //       <div className="w-full lg:w-1/3">

  //         <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-24">

  //           <h2 className="text-xl font-bold mb-6 text-gray-800">

  //             {editingId ? '✏️ Edit Product' : '✨ Add New Product'}

  //           </h2>


  //           <form
  //             onSubmit={handleSubmit}
  //             className="flex flex-col gap-4"
  //           >

  //             <input
  //               type="text"
  //               name="name"
  //               value={formData.name}
  //               onChange={handleChange}
  //               required
  //               className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-gray-50"
  //               placeholder="Product Name"
  //             />


  //             <div className="flex gap-4">

  //               <input
  //                 type="number"
  //                 name="price"
  //                 value={formData.price}
  //                 onChange={handleChange}
  //                 required
  //                 min="0"
  //                 className="w-1/2 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-gray-50"
  //                 placeholder="Price (₹)"
  //               />

  //               <input
  //                 type="number"
  //                 name="stock"
  //                 value={formData.stock}
  //                 onChange={handleChange}
  //                 required
  //                 min="0"
  //                 className="w-1/2 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-gray-50"
  //                 placeholder="Stock"
  //               />

  //             </div>


  //             <select
  //               name="category"
  //               value={formData.category}
  //               onChange={handleChange}
  //               className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500 bg-gray-50"
  //             >

  //               <option value="Electronics">Electronics</option>
  //               <option value="Clothing">Clothing</option>
  //               <option value="Groceries">Groceries</option>
  //               <option value="Books">Books</option>

  //             </select>


  //             <button
  //               type="submit"
  //               disabled={loading}
  //               className="mt-2 w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg disabled:opacity-50"
  //             >

  //               {loading
  //                 ? 'Saving...'
  //                 : editingId
  //                   ? 'Update Product'
  //                   : 'Add Product'
  //               }

  //             </button>


  //             {editingId && (

  //               <button
  //                 type="button"
  //                 onClick={handleCancelEdit}
  //                 className="w-full bg-gray-100 text-gray-600 font-bold py-3 rounded-xl hover:bg-gray-200 transition-all"
  //               >

  //                 Cancel Edit

  //               </button>

  //             )}

  //           </form>

  //         </div>

  //       </div>


  //       {/* ================= INVENTORY ================= */}

  //       <div className="w-full lg:w-2/3">

  //         <div className="flex justify-between items-end mb-6">

  //           <h2 className="text-2xl font-bold text-gray-800">
  //             Inventory
  //           </h2>

  //           <span className="bg-indigo-100 text-indigo-800 text-sm font-bold px-3 py-1 rounded-full">
  //             {filteredProducts.length} Items
  //           </span>

  //         </div>


  //         {/* EMPTY STATE */}

  //         {filteredProducts.length === 0 ? (

  //           <div className="bg-white p-12 rounded-2xl shadow-sm text-center">

  //             <span className="text-4xl mb-4 block">
  //               🔍
  //             </span>

  //             <h3 className="text-lg font-bold text-gray-700">
  //               No products found
  //             </h3>

  //             <p className="text-gray-500">
  //               Try changing your search or add a new product.
  //             </p>

  //           </div>

  //         ) : (


  //           /* PRODUCT CARDS */

  //           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

  //             {filteredProducts.map((product) => (

  //               <div
  //                 key={product.id}
  //                 className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 flex flex-col hover:shadow-lg transition-all"
  //               >

  //                 <div className="h-32 bg-linear-to-r from-indigo-100 to-purple-100 flex items-center justify-center relative">

  //                   <span className="text-4xl opacity-50">
  //                     📦
  //                   </span>

  //                   <span className="absolute top-3 right-3 bg-white text-xs font-bold text-gray-700 px-3 py-1 rounded-full shadow-sm">
  //                     {product.category}
  //                   </span>

  //                 </div>


  //                 <div className="p-5 flex flex-col grow">

  //                   <h3 className="text-lg font-bold text-gray-800 mb-1">
  //                     {product.name}
  //                   </h3>

  //                   <p className="text-2xl font-extrabold text-indigo-600 mb-2">
  //                     ₹{Number(product.price).toLocaleString("en-IN")}
  //                   </p>

  //                   <p className="text-sm text-gray-500 mb-4">

  //                     Stock:

  //                     <span className={
  //                       Number(product.stock) > 5
  //                         ? 'text-green-600 font-semibold'
  //                         : Number(product.stock) > 0
  //                           ? 'text-orange-500 font-semibold'
  //                           : 'text-red-500 font-semibold'
  //                     }>

  //                       {' '}{product.stock} units

  //                     </span>

  //                   </p>


  //                   <div className="mt-auto pt-4 border-t border-gray-100 flex gap-3">

  //                     <button
  //                       onClick={() => handleEditClick(product)}
  //                       className="flex-1 bg-white border border-gray-200 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-50 text-sm"
  //                     >

  //                       Edit

  //                     </button>


  //                     <button
  //                       onClick={() => handleDelete(product.id)}
  //                       className="flex-1 bg-red-50 text-red-600 font-semibold py-2 rounded-lg hover:bg-red-100 text-sm"
  //                     >

  //                       Delete

  //                     </button>

  //                   </div>

  //                 </div>

  //               </div>

  //             ))}

  //           </div>

  //         )}

  //       </div>

  //     </div>

  //   </div>

  // );


useEffect(() => {
  let ignore = false;

  const checkBackend = async () => {
    try {
      const response = await axios.get(
        'http://localhost:3000/health',
        { timeout: 3000 }
      );

      if (!ignore && response.data.status === 'ok') {
        setBackendStatus('online');
      } else if (!ignore) {
        setBackendStatus('offline');
      }
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      if (!ignore) {
        setBackendStatus('offline');
      }
    }
  };

  checkBackend();

  const interval = setInterval(checkBackend, 10000);

  return () => {
    ignore = true;
    clearInterval(interval);
  };
}, []);


return (
  <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-12">

    <Toaster position="top-right" />

    {/* NAVBAR */}
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between gap-6">

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <span className="text-2xl">🔥</span>
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              ProductHub
            </h1>
            <p className="text-[10px] font-bold tracking-[2px] text-slate-400 uppercase">
              Inventory Management
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 w-full max-w-sm focus-within:border-indigo-400 focus-within:bg-white transition">
          <span className="text-slate-400">🔍</span>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent outline-none w-full text-sm text-slate-700 placeholder:text-slate-400"
          />
        </div>

       
{/* <div
  className={`hidden md:flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full ${
    backendStatus === 'online'
      ? 'text-emerald-600 bg-emerald-50'
      : backendStatus === 'offline'
        ? 'text-red-600 bg-red-50'
        : 'text-amber-600 bg-amber-50'
  }`}
>
  <span
    className={`w-2 h-2 rounded-full ${
      backendStatus === 'online'
        ? 'bg-emerald-500'
        : backendStatus === 'offline'
          ? 'bg-red-500'
          : 'bg-amber-500 animate-pulse'
    }`}
  ></span>

  {backendStatus === 'online'
    ? 'System Online'
    : backendStatus === 'offline'
      ? 'System Offline'
      : 'Checking...'}
</div> */}

<div className={`hidden md:flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full ${
  backendStatus === 'online'
    ? 'text-emerald-600 bg-emerald-50'
    : backendStatus === 'offline'
      ? 'text-red-600 bg-red-50'
      : 'text-amber-600 bg-amber-50'
}`}>
  <span className={`w-2 h-2 rounded-full ${
    backendStatus === 'online'
      ? 'bg-emerald-500'
      : backendStatus === 'offline'
        ? 'bg-red-500'
        : 'bg-amber-500 animate-pulse'
  }`}></span>

  <span>
    {backendStatus === 'online'
      ? 'System Online'
      : backendStatus === 'offline'
        ? 'System Offline'
        : 'Checking...'}
  </span>
</div>


      </div>
    </nav>

    {/* MAIN CONTAINER */}
    <main className="max-w-7xl mx-auto px-5 lg:px-8 pt-9">

      {/* PAGE HEADING */}
      <div className="mb-8">
        <p className="text-sm font-semibold text-indigo-600 mb-2">
          OVERVIEW
        </p>

        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Dashboard Overview
        </h2>

        <p className="text-slate-500 text-sm mt-2">
          Monitor your inventory and manage your products in one place.
        </p>
      </div>

      {/* DASHBOARD STATS */}
      <DashboardStats products={products} />

      {/* MOBILE SEARCH */}
      <div className="sm:hidden mb-6 flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="outline-none w-full text-sm"
        />
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-7 items-start">

        {/* ADD PRODUCT FORM */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5">
            <p className="text-indigo-100 text-xs font-bold tracking-widest uppercase mb-1">
              Product Management
            </p>

            <h2 className="text-xl font-bold text-white">
              {editingId ? "✏️ Edit Product" : "✨ Add New Product"}
            </h2>

            <p className="text-indigo-100 text-sm mt-1">
              {editingId
                ? "Update your product details."
                : "Add a new item to your inventory."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Product Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter product name"
                className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Price (₹)
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="Price"
                  className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Stock
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  min="0"
                  placeholder="Quantity"
                  className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
                />
              </div>

            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition"
              >
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Groceries">Groceries</option>
                <option value="Books">Books</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-200 transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? "Saving..."
                : editingId
                  ? "Update Product →"
                  : "+ Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    name: "",
                    price: "",
                    category: "Electronics",
                    stock: "",
                  });
                }}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-3 rounded-xl transition"
              >
                Cancel Edit
              </button>
            )}

          </form>
        </section>

        {/* INVENTORY SECTION */}
        <section className="min-w-0">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Inventory
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Manage and track all your products.
              </p>
            </div>

            <span className="bg-indigo-100 text-indigo-700 text-sm font-bold px-4 py-2 rounded-full">
              {filteredProducts.length} Items
            </span>

          </div>

          {filteredProducts.length === 0 ? (

            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
              <div className="text-5xl mb-4">📦</div>

              <h3 className="text-lg font-bold text-slate-800">
                No products found
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                Try another search or add a new product.
              </p>
            </div>

          ) : (

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

              {filteredProducts.map((product) => (

                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >

                  {/* PRODUCT IMAGE AREA */}
                  <div className="h-40 bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-100 flex items-center justify-center relative">

                    <span className="text-6xl drop-shadow-sm">
                      📦
                    </span>

                    <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                      {product.category}
                    </span>

                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="p-5">

                    <div className="flex justify-between items-start gap-3">

                      <div className="min-w-0">
                        <h3 className="text-lg font-bold text-slate-900 truncate">
                          {product.name}
                        </h3>

                        <p className="text-2xl font-extrabold text-indigo-600 mt-2">
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap ${
                        Number(product.stock) === 0
                          ? "bg-red-50 text-red-600"
                          : Number(product.stock) <= 5
                            ? "bg-amber-50 text-amber-600"
                            : "bg-emerald-50 text-emerald-600"
                      }`}>
                        {Number(product.stock) === 0
                          ? "Out of Stock"
                          : Number(product.stock) <= 5
                            ? "Low Stock"
                            : "In Stock"}
                      </span>

                    </div>

                    <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-100">

                      <p className="text-sm text-slate-500">
                        Available Quantity
                      </p>

                      <p className="text-sm font-bold text-slate-800">
                        {product.stock} units
                      </p>

                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="flex gap-3 mt-5">

                      <button
                        onClick={() => handleEditClick(product)}
                        className="flex-1 border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-semibold text-sm py-2.5 rounded-xl transition"
                      >
                        ✏️ Edit
                      </button>

                      <button
                        onClick={() => handleDelete(product.id)}
                        className="flex-1 border border-red-200 text-red-500 hover:bg-red-50 font-semibold text-sm py-2.5 rounded-xl transition"
                      >
                        🗑 Delete
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>

      {/* FOOTER */}
      <footer className="text-center text-xs text-slate-400 mt-12">
        ProductHub © 2026 · Inventory Management Dashboard
      </footer>

    </main>
  </div>
);


}

export default App;
