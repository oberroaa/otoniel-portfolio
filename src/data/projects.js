import es from "../locales/es.json";
import en from "../locales/en.json";

export const projects = es.projects.items.map((esItem, index) => {
    const enItem = en.projects.items[index] || esItem;
    return {
        id: esItem.id,
        es: {
            title: esItem.title,
            description: esItem.description
        },
        en: {
            title: enItem.title,
            description: enItem.description
        },
        tech: esItem.tech,
        image: esItem.image
    };
});
