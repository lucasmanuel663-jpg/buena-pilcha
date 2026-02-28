<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Buena Pilcha | Ropa Americana Premium</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&family=Oswald:wght@500;700&display=swap" rel="stylesheet">
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        body {
            font-family: 'Montserrat', sans-serif;
            /* Esta propiedad evita el scroll horizontal y el margen blanco a la derecha */
            overflow-x: hidden; 
        }
        .font-hero {
            font-family: 'Oswald', sans-serif;
        }
        .hero-bg {
            /* Imagen de fondo representativa de streetwear */
            background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1920&auto=format&fit=crop');
            background-size: cover;
            background-position: center;
        }
        /* Ocultar scrollbar en la barra de categorias para móviles */
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-gray-100 w-full m-0 p-0">

    <!-- Top Banner -->
    <div class="w-full bg-[#EEDB9F] text-black text-center py-2 text-xs md:text-sm font-bold tracking-widest">
        ENVÍOS A TODO EL PAÍS • COMODORO RIVADAVIA • STREETWEAR PREMIUM
    </div>

    <!-- Navbar -->
    <nav class="w-full bg-black text-white py-4 px-6 md:px-12 flex justify-between items-center">
        <!-- Logo -->
        <div class="flex items-center gap-2 cursor-pointer">
            <div class="w-12 h-12 bg-white rounded-md flex items-center justify-center border-2 border-[#EEDB9F] overflow-hidden relative">
                <div class="absolute w-full h-full bg-blue-900 top-2 rounded-t-full scale-110"></div>
                <span class="relative text-black font-black text-xs text-center leading-tight">10<br><span class="text-[8px] text-red-600">BUENA</span><br><span class="text-[8px] text-red-600">PILCHA</span></span>
            </div>
        </div>

        <!-- Links & Cart -->
        <div class="flex items-center gap-6 md:gap-8">
            <a href="#" class="hidden md:block text-sm font-bold hover:text-[#EEDB9F] transition-colors">COLECCIÓN</a>
            <button class="flex items-center gap-2 hover:text-[#EEDB9F] transition-colors">
                <i data-lucide="shopping-bag" class="w-5 h-5"></i>
                <span class="text-sm font-bold">(0)</span>
            </button>
        </div>
    </nav>

    <!-- Hero Section -->
    <header class="w-full h-[50vh] md:h-[70vh] hero-bg flex flex-col items-center justify-center text-center px-4">
        <h3 class="text-[#EEDB9F] tracking-[0.3em] font-bold text-sm md:text-base mb-2">BUENA PILCHA</h3>
        <h1 class="font-hero text-white text-5xl md:text-8xl font-black uppercase tracking-tight leading-none mb-1">
            ROPA AMERICANA
        </h1>
        <h2 class="font-hero text-[#C8102E] text-5xl md:text-8xl font-black uppercase tracking-tight leading-none">
            PREMIUM
        </h2>
    </header>

    <!-- Category Filter Bar -->
    <div class="w-full bg-[#0a0a0a] py-6 border-b border-gray-800">
        <div class="max-w-7xl mx-auto px-4 md:px-8 overflow-x-auto scrollbar-hide">
            <div class="flex justify-start md:justify-center items-center gap-3 min-w-max pb-2">
                <button class="bg-[#EEDB9F] text-black border border-[#EEDB9F] shadow-[0_0_15px_rgba(238,219,159,0.3)] px-6 py-2.5 text-[11px] font-black tracking-[0.15em] uppercase rounded-sm transition-all">
                    TODAS
                </button>
                <button class="bg-transparent text-[#EEDB9F]/70 border border-gray-800 hover:border-gray-600 hover:text-[#EEDB9F] px-6 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase rounded-sm transition-all">
                    CAMISETAS
                </button>
                <button class="bg-transparent text-[#EEDB9F]/70 border border-gray-800 hover:border-gray-600 hover:text-[#EEDB9F] px-6 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase rounded-sm transition-all">
                    BUZOS
                </button>
                <button class="bg-transparent text-[#EEDB9F]/70 border border-gray-800 hover:border-gray-600 hover:text-[#EEDB9F] px-6 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase rounded-sm transition-all">
                    PANTALONES
                </button>
                <button class="bg-transparent text-[#EEDB9F]/70 border border-gray-800 hover:border-gray-600 hover:text-[#EEDB9F] px-6 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase rounded-sm transition-all">
                    SHORTS
                </button>
                <button class="bg-transparent text-[#EEDB9F]/70 border border-gray-800 hover:border-gray-600 hover:text-[#EEDB9F] px-6 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase rounded-sm transition-all">
                    MEDIAS
                </button>
                <button class="bg-transparent text-[#EEDB9F]/70 border border-gray-800 hover:border-gray-600 hover:text-[#EEDB9F] px-6 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase rounded-sm transition-all">
                    GORRAS
                </button>
            </div>
        </div>
    </div>

    <!-- Products Section -->
    <main class="w-full max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
            <h2 class="text-3xl font-black uppercase">Últimos Ingresos</h2>
            
            <div class="flex items-center gap-4">
                <!-- Botón de Administrador para subir ropa (Oculto por defecto para el público) -->
                <button id="btn-admin-upload" class="hidden bg-[#EEDB9F] text-black border-2 border-black px-5 py-2.5 text-xs font-black uppercase tracking-wider items-center gap-2 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-y-1 hover:translate-x-1 cursor-pointer">
                    <i data-lucide="upload" class="w-4 h-4"></i> Subir Prenda
                </button>
                
                <a href="#" class="text-sm font-bold underline hover:text-gray-600 hidden sm:block">Ver todo</a>
            </div>
        </div>

        <!-- Grid de Productos -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <!-- Producto 1: Ropa -->
            <div class="group flex flex-col">
                <div class="w-full aspect-square bg-gray-200 overflow-hidden relative mb-4 cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1606156190562-3eb41d7ce5fb?q=80&w=800&auto=format&fit=crop" alt="" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute top-3 left-3 bg-black text-white text-xs font-bold px-2 py-1 uppercase tracking-wider">
                        Nuevo
                    </div>
                </div>
                <h3 class="font-bold text-lg mb-1 cursor-pointer hover:text-gray-600 transition-colors">Campera Nike Vintage 90s</h3>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-gray-900 font-black text-lg">$45.000</span>
                    <span class="text-green-600 font-bold text-sm">● Disponible</span>
                </div>
                <button class="mt-auto w-full bg-black text-white border border-black hover:bg-[#EEDB9F] hover:text-black hover:border-[#EEDB9F] py-3 text-xs font-bold uppercase tracking-[0.15em] transition-all flex justify-center items-center gap-2">
                    <i data-lucide="shopping-bag" class="w-4 h-4"></i> Agregar
                </button>
            </div>

            <!-- Producto 2: Ropa -->
            <div class="group flex flex-col">
                <div class="w-full aspect-square bg-gray-200 overflow-hidden relative mb-4 cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" alt="" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                </div>
                <h3 class="font-bold text-lg mb-1 cursor-pointer hover:text-gray-600 transition-colors">Buzo Hoodie Oversize</h3>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-gray-900 font-black text-lg">$55.000</span>
                    <span class="text-green-600 font-bold text-sm">● Disponible</span>
                </div>
                <button class="mt-auto w-full bg-black text-white border border-black hover:bg-[#EEDB9F] hover:text-black hover:border-[#EEDB9F] py-3 text-xs font-bold uppercase tracking-[0.15em] transition-all flex justify-center items-center gap-2">
                    <i data-lucide="shopping-bag" class="w-4 h-4"></i> Agregar
                </button>
            </div>

            <!-- Producto 3: Medias -->
            <div class="group flex flex-col">
                <div class="w-full aspect-square bg-gray-200 overflow-hidden relative mb-4 cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?q=80&w=800&auto=format&fit=crop" alt="" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                </div>
                <h3 class="font-bold text-lg mb-1 cursor-pointer hover:text-gray-600 transition-colors">Pack Medias Deportivas Altas</h3>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-gray-900 font-black text-lg">$12.000</span>
                    <span class="text-green-600 font-bold text-sm">● Disponible</span>
                </div>
                <button class="mt-auto w-full bg-black text-white border border-black hover:bg-[#EEDB9F] hover:text-black hover:border-[#EEDB9F] py-3 text-xs font-bold uppercase tracking-[0.15em] transition-all flex justify-center items-center gap-2">
                    <i data-lucide="shopping-bag" class="w-4 h-4"></i> Agregar
                </button>
            </div>

            <!-- Producto 4: Gorras -->
            <div class="group flex flex-col">
                <div class="w-full aspect-square bg-gray-200 overflow-hidden relative mb-4 cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop" alt="" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                </div>
                <h3 class="font-bold text-lg mb-1 cursor-pointer hover:text-gray-600 transition-colors">Gorra Trucker Vintage</h3>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-gray-900 font-black text-lg">$18.500</span>
                    <span class="text-green-600 font-bold text-sm">● Disponible</span>
                </div>
                <button class="mt-auto w-full bg-black text-white border border-black hover:bg-[#EEDB9F] hover:text-black hover:border-[#EEDB9F] py-3 text-xs font-bold uppercase tracking-[0.15em] transition-all flex justify-center items-center gap-2">
                    <i data-lucide="shopping-bag" class="w-4 h-4"></i> Agregar
                </button>
            </div>

        </div>
    </main>

    <!-- Footer Simple -->
    <footer class="w-full bg-black text-white py-12 text-center">
        <div class="text-[#EEDB9F] font-black text-2xl mb-4">BUENA PILCHA</div>
        <p class="text-sm text-gray-400">Streetwear Premium en Comodoro Rivadavia.</p>
        <p class="text-xs text-gray-500 mt-8">© 2026 Buena Pilcha. Todos los derechos reservados.</p>
    </footer>

    <script>
        // Inicializar iconos de Lucide
        lucide.createIcons();

        // SIMULACIÓN DE MODO ADMINISTRADOR:
        // Si en el navegador agregas "?admin=true" al final de tu URL, el botón de subir prenda aparecerá.
        // Ejemplo: tusitio.com/index.html?admin=true
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('admin') === 'true') {
            const adminBtn = document.getElementById('btn-admin-upload');
            if (adminBtn) {
                adminBtn.classList.remove('hidden');
                adminBtn.classList.add('flex'); // Lo volvemos a mostrar correctamente alineado
            }
        }
    </script>
</body>
</html>