import { useLocalStorage } from "./useLocalStorage";

export function useVisitedCountries() {
  const [visitedCodes, setVisitedCodes] = useLocalStorage<string[]>(
    "visitedCountries",
    []
  );

  function isVisited(code: string) {
    return visitedCodes.includes(code);
  }

  function toggleVisited(code: string) {
    setVisitedCodes((current) =>
      current.includes(code)
        ? current.filter((item) => item !== code)
        : [...current, code]
    );
  }

  return {
    visitedCodes,
    isVisited,
    toggleVisited
  };
}