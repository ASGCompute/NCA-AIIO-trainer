// 2.1 · Data types, EDA and features: three kinds of data, an EDA screen, encoding and scaling, embeddings, a feature store serving training and inference.
import { L, s } from "./_kit.mjs";
export const d3 = true;
const n = (id, kw, name, read) => ({ id, kw, name, read });
export const meta = {
  id: "a2-1", topic: "2.1",
  title: L("Типы данных, EDA и признаки", "Data types, EDA and features", "Tipos de datos, EDA y características"),
  cap: L("Данные бывают таблицами, JSON и свободным текстом. Сначала их изучают (EDA), потом готовят признаки и эмбеддинги, а feature store раздаёт их одинаково.", "Data comes as tables, JSON and free text. First you explore it (EDA), then prepare features and embeddings, and a feature store serves them the same way everywhere.", "Los datos llegan como tablas, JSON y texto libre. Primero se exploran (EDA), luego se preparan características y embeddings, y un feature store los sirve igual en todas partes."),
  nodes: [
    n("types", "structured|semi-structured|unstructured|JSON|структур", L("Типы данных", "Data types", "Tipos de datos"), L("Таблицы, полуструктурированные JSON-логи, текст и картинки", "Tables, semi-structured JSON logs, text and images", "Tablas, logs JSON semiestructurados, texto e imágenes")),
    n("eda", "EDA|exploratory|distribution|outlier|разведочн|распредел", L("EDA", "EDA", "EDA"), L("Понять данные до модели: распределения, пропуски, выбросы", "Understand the data before modeling: distributions, gaps, outliers", "Entender los datos antes de modelar: distribuciones, huecos, atípicos")),
    n("encode", "one-hot|encod|scal|normaliz|категор|масштаб", L("Кодирование и масштаб", "Encoding and scaling", "Codificación y escala"), L("Категории — one-hot, числа — к похожим диапазонам", "Categories become one-hot; numbers go to similar ranges", "Las categorías pasan a one-hot; los números, a rangos parecidos")),
    n("emb", "embedding|dense vector|эмбеддинг|вектор", L("Эмбеддинги", "Embeddings", "Embeddings"), L("Плотные векторы для поиска по смыслу", "Dense vectors for search by meaning", "Vectores densos para buscar por significado")),
    n("fstore", "feature store|online|consistent|хранилище признаков", L("Feature store", "Feature store", "Feature store"), L("Одни и те же признаки для обучения и онлайн-инференса", "The same features for training and online inference", "Las mismas características para entrenar y para inferencia en línea")),
  ],
  steps: [
    s("types", ["in"], "Данные бывают структурированные (таблицы), полуструктурированные (JSON-логи) и неструктурированные (текст, картинки, аудио).", "Data comes structured (tables), semi-structured (JSON logs) and unstructured (text, images, audio).", "Los datos pueden ser estructurados (tablas), semiestructurados (logs JSON) y no estructurados (texto, imágenes, audio)."),
    s("eda", [], "EDA: сначала понять данные — распределения, пропуски, выбросы, связи — и только потом строить модель.", "EDA: understand the data first (distributions, gaps, outliers, relationships), then build the model.", "EDA: primero entender los datos (distribuciones, huecos, valores atípicos, relaciones) y luego construir el modelo."),
    s("encode", [], "Признаки готовят для модели: категории — one-hot, числа масштабируют к похожим диапазонам, чтобы большие значения не доминировали.", "Features are prepared for the model: categories become one-hot vectors, and numbers are scaled to similar ranges so large values don't dominate.", "Las características se preparan: las categorías pasan a one-hot y los números se escalan a rangos parecidos para que los valores grandes no dominen."),
    s("emb", ["emb"], "Текст, картинки и звук для поиска по смыслу превращают в эмбеддинги — плотные векторы.", "Text, images and audio become embeddings, dense vectors, for search by meaning.", "Texto, imágenes y audio se convierten en embeddings, vectores densos, para buscar por significado."),
    s("fstore", ["serve"], "Feature store отдаёт одни и те же признаки и обучению, и онлайн-инференсу.", "A feature store serves the same features to training and to online inference.", "Un feature store da las mismas características al entrenamiento y a la inferencia en línea."),
  ],
};
