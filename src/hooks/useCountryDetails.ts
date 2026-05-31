import {useQuery } from "@tanstack/react-query";
import { getCountryByCode } from "../api/countriesApi";

export function useCountryDetails(code?: string) {
	return useQuery({
		queryKey: ["country", code],
		queryFn: () => getCountryByCode(code!),
		enabled: Boolean(code)
	});
}