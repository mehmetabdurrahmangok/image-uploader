import { NextResponse } from "next/server";
import path from "path";
import { writeFile } from "fs/promises";
import { error } from "console";

// POST isteği (Dosya yükleme)
export const POST = async (req: Request) => {
    // 1. Form verisini (FormData) al
    const formData = await req.formData();

    // 2. içinden "file" isimli dosyayı çek (Postman da key olarak file kullanacaz)
    const file = formData.get("file");

    // kontrol file var mı?
    if (!file) {
        return NextResponse.json({ error: "Dosya bulunamadı" }, { status: 400 });
    }

    // 3. Gelen veri gerçekten bir dosya mı?
    // Next.js de dosya "File" objesi olarak gelir.
    const buffer = Buffer.from(await (file as File).arrayBuffer());

    // Dosya adını al (Boşlukları alt tire ile değiş)
    const filename = Buffer.from(await (file as File).name.replaceAll(" ", "_"));

    try {
        // 4. Dosyayı kaydet
        // Not: Next.js de "public" klasörü dışarıya açıktır.
        // o yüzden dosyayı public/upload içinde kaydedeceğiz

        // Klasör yolu: Projenin olduğu yer + public + uploads + dosya adı
        const filePath = path.join(process.cwd(), "public/uploads/" + filename);

        // diske yaz
        await writeFile(filePath, buffer);

        return NextResponse.json({ 
            Message: "Başarılı", 
            status: 201, 
            imageUrl: `/uploads/${filename}` // Frontend'in resmi göstereceği link
        });

    } catch (error) {
        console.log("Hata oluştu: ", error);
        return NextResponse.json({ Message: "Yükleme başarısız", status: 500 });      
    }
};


