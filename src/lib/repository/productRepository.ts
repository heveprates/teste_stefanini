import {Product} from "@/types/product";

const staticProducts: Product[] = [
    {
        id: "1",
        name: "Smartphone Premium XZ",
        description: "Smartphone de última geração com câmera de 108MP, processador octacore, 256GB de armazenamento e tela AMOLED de 6.7 polegadas. Bateria de longa duração e carregamento rápido.",
        price: 3499.90,
        promotionalPrice: 2999.90,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
        category: "Eletrônicos",
    },
    {
        id: "2",
        name: "Fone de Ouvido Bluetooth Pro",
        description: "Fone de ouvido premium com cancelamento de ruído ativo, som de alta fidelidade e bateria que dura até 30 horas.",
        price: 899.90,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        category: "Áudio",
    },
    {
        id: "3",
        name: "Notebook Gamer Ultra",
        description: "Notebook de alta performance com processador Intel i9, 32GB RAM, RTX 4070, tela 17' 240Hz. Ideal para jogos e edição profissional.",
        price: 8999.90,
        promotionalPrice: 7499.90,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80",
        category: "Eletrônicos",
    },
    {
        id: "4",
        name: "Smartwatch Fitness Pro",
        description: "Smartwatch com monitoramento cardíaco 24h, GPS integrado, resistente à água e autonomia de 7 dias.",
        price: 1299.90,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
        category: "Wearables",
    },
    {
        id: "5",
        name: "Câmera DSLR Profissional",
        description: "Câmera profissional 45MP, sensor full-frame, vídeo 4K 60fps, ideal para fotografia profissional e cinegrafistas.",
        price: 12999.90,
        promotionalPrice: 10999.90,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",
        category: "Fotografia",
    },
    {
        id: "6",
        name: "Tablet Pro 12.9",
        description: "Tablet premium com tela Retina de 12.9 polegadas, chip M2, 256GB de armazenamento. Perfeito para produtividade e entretenimento.",
        price: 6499.90,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
        category: "Eletrônicos",
    },
    {
        id: "7",
        name: "Caixa de Som Bluetooth 360°",
        description: "Caixa de som portátil com som 360 graus, resistente à água IPX7, 20 horas de bateria e graves potentes.",
        price: 599.90,
        promotionalPrice: 449.90,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
        category: "Áudio",
    },
    {
        id: "8",
        name: "Mouse Gamer RGB",
        description: "Mouse gamer de precisão com sensor óptico 16000 DPI, 8 botões programáveis e iluminação RGB customizável.",
        price: 299.90,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
        category: "Periféricos",
    },
    {
        id: "9",
        name: "Teclado Mecânico RGB",
        description: "Teclado mecânico com switches Cherry MX Red, iluminação RGB por tecla, estrutura em alumínio e teclas anti-ghosting.",
        price: 799.90,
        promotionalPrice: 649.90,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
        category: "Periféricos",
    },
    {
        id: "10",
        name: "Monitor Ultrawide 34",
        description: "Monitor ultrawide curvo 34 polegadas, resolução QHD 3440x1440, 144Hz, HDR400, ideal para multitarefa e games.",
        price: 3299.90,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
        category: "Monitores",
    },
    {
        id: "11",
        name: "Drone com Câmera 4K",
        description: "Drone profissional com câmera 4K estabilizada em gimbal, GPS, alcance de 8km e autonomia de 30 minutos de voo.",
        price: 4999.90,
        promotionalPrice: 3999.90,
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
        category: "Fotografia",
    },
    {
        id: "12",
        name: "Cadeira Gamer Ergonômica",
        description: "Cadeira gamer com apoio lombar ajustável, reclinável até 180°, almofadas de memória e estrutura reforçada até 150kg.",
        price: 1899.90,
        promotionalPrice: 1599.90,
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&q=80",
        category: "Mobiliário",
    }
];

export async function getAllProducts(): Promise<Product[]> {
    return staticProducts;
}

export async function getProductById(id: string): Promise<Product | undefined> {
    const product = staticProducts.find((p) => p.id === id);
    return product ?? undefined;
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
    return staticProducts.filter((p) => p.category === category);
}

export async function getProductsBySearch(search: string): Promise<Product[]> {
    return staticProducts.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
        || p.description.toLowerCase().includes(search.toLowerCase())
    );
}

export async function getAllCategories(): Promise<string[]> {
    return Array.from(new Set(staticProducts.map((p) => p.category))).sort();
}
