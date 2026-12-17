import animationAsCommunication from './articles/animation-as-communication.json';

/** Un trozo de texto. `em` = cursiva, `strong` = subtítulo en negrita, `href` = enlace. */
export type Segment = { text: string; em?: boolean; strong?: boolean; href?: string };
export type Paragraph = Segment[];

/** Cifra destacada con su etiqueta, p. ej. { value: "8 of 9", label: "Standard design" }. */
export type Stat = { value: string; label: string };
export type StatsItem = { stats: Stat[] };

/** Lista de referencias bibliográficas, una por línea. */
export type ReferencesItem = { references: string[] };

/**
 * Demo interactiva dentro de una sección. `demo` elige el componente; para una demo nueva,
 * añade su nombre aquí, su componente y un `if` en TextSection.
 */
export type PermissionsDemoItem = {
  demo: 'permissions';
  person: string;
  role: string;
  before: string[];
  after: string[];
};

/**
 * Lo que puede haber dentro de una sección de texto, en el orden que quieras:
 * un párrafo (lista de Segment), cifras ({ stats }), referencias ({ references }) o una demo ({ demo }).
 */
export type TextItem = Paragraph | StatsItem | ReferencesItem | PermissionsDemoItem;

/** Sección de texto. `heading` es la etiqueta corta sobre el texto (opcional); `lead`, la frase grande que abre el texto. */
export type TextBlock = { type: 'text'; heading?: string; lead?: string; content: TextItem[] };

/** Imagen o animación. Sin `src` se muestra un hueco con `label`. `caption` y `link` (bajo el pie) son opcionales. */
export type FigureBlock = {
  type: 'figure';
  label: string;
  caption?: string;
  src?: string;
  alt?: string;
  link?: { text: string; href: string };
};

/** Un artículo es una lista ordenada de bloques: puedes poner los que quieras, en el orden que quieras. */
export type Block = TextBlock | FigureBlock;

export type Article = {
  number: string;
  year: string;
  topic: string;
  title: string;
  subtitle: string;
  /** Imagen principal: opcional. Sin `heroLabel` ni `heroSrc`, el artículo no lleva imagen arriba. */
  heroLabel?: string;
  heroSrc?: string;
  heroAlt?: string;
  blocks: Block[];
};

// La clave es el slug de la URL. Para añadir un artículo: un JSON y una línea aquí.
// `as Article`: TypeScript lee los JSON como `type: string` y no puede comprobar que
// sea 'text' | 'figure', así que se lo afirmamos aquí. Si te equivocas en un
// `type`, el bloque simplemente no se dibujará.
const articles = new Map<string, Article>([
  ['animation-as-communication', animationAsCommunication as Article],
]);

export function listArticles(): { slug: string; article: Article }[] {
  return Array.from(articles, ([slug, article]) => ({ slug, article }));
}

export function getArticle(slug: string): Article | undefined {
  return articles.get(slug);
}
