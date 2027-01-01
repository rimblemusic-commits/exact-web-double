import { queryOptions } from "@tanstack/react-query";
import { getPublicCase, getPublicCases } from "./archive.functions";
export const publicCasesOptions = () =>
  queryOptions({
    queryKey: ["archive", "public"],
    queryFn: () => getPublicCases(),
    staleTime: 30000,
    refetchInterval: 180000,
  });
export const publicCaseOptions = (number: number) =>
  queryOptions({
    queryKey: ["archive", "case", number],
    queryFn: () => getPublicCase({ data: { number } }),
    staleTime: 30000,
    refetchInterval: 180000,
  });
