import { createContext, useState } from "react";

// بننشئ Context اسمه FavoritesContext ونحدد قيمة افتراضية (مفيدة للـ autocomplete أو لو استخدمتي الـ Context بدون Provider)
export const FavoritesContext = createContext({
    ids: [], // مصفوفة الـ ids المفضلة (الافتراضية فاضية)
    addfavorite: (id) => {}, // دالة افتراضية لإضافة مفضلة
    removefavorite: (id) => {}, // دالة افتراضية لإزالة مفضلة
});

// Provider component اللي هيوفر القيم للمكونات اللي جواها
function FavoritesContextProvider({ children }) {
    // state لتخزين الـ ids المفضلة
    const [favoriteMealIds, setfavoriteMealIds] = useState([]);
    
    // دالة لإضافة id جديد للمفضلات
    // بنستخدم النسخة الانعكاسية من setState عشان نضمن إننا نشتغل على الحالة الأحدث
    function addfavorite(id) {
        setfavoriteMealIds((currentFavIds) => [...currentFavIds, id]);
    }

    // دالة لإزالة id من المفضلات
    // بتفلتر المصفوفة وترجع كل ids اللي مش هو الـ id المطلوب
    function removeFaveIds(id) {
        setfavoriteMealIds((currentFavIds) =>
            currentFavIds.filter((mealId) => mealId !== id)
        );
    }

    // القيمة اللي هنمررها للـ Context — أي مكون مستهلك هيقدر يوصل للـ ids والدوال دي
    const value = {
        ids: favoriteMealIds,
        addfavorite: addfavorite,
        removefavorite: removeFaveIds,
    };

    // نرجع الـ Provider اللي بيوصل القيمة دي لأي مكون جوايه
    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
}

// نصدر الـ Provider كـ default علشان نستخدمه لفّ الشجرة بتاعة التطبيق
export default FavoritesContextProvider;
