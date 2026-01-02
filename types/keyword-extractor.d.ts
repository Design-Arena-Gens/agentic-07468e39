declare module "keyword-extractor" {
  interface Options {
    language?: string;
    remove_digits?: boolean;
    return_changed_case?: boolean;
    remove_duplicates?: boolean;
  }

  interface KeywordExtractor {
    extract(text: string, options?: Options): string[];
  }

  const keywordExtractor: KeywordExtractor;
  export default keywordExtractor;
}
